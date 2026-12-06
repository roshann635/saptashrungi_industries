import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles, X, Send, MessageSquare, Bookmark, Check,
  ArrowRight, Video, Sliders, Truck
} from 'lucide-react';
import { INITIAL_PRODUCTS } from '../../utils/seedData';
import { lookupPincodeDelivery } from '../../data/mallCatalog';
import { enrichProduct, formatINR } from '../../utils/productHelpers';
import { useSite } from '../../context/SiteContext';
import { useMoodboard } from '../../context/MoodboardContext';

const STARTER_CHIPS = [
  'Plan workstations & chairs for a 20-person office',
  'Bulk quote for school desk benches & lab furniture',
  'Design a modular kitchen or wardrobe in Pune',
  'Book a visit to Akurdi Pune Showroom / Waluj Factory',
];

const INITIAL_MESSAGE = {
  id: 'welcome',
  sender: 'stylist',
  text: 'Namaste! Welcome to M/S Saptashrungi Industries. I am your Factory-Direct Showroom & Project Advisor. Ask me to plan an office floor, quote school/auditorium tenders, design a modular home in Pune, or check delivery by pincode.',
  products: [],
};

const AIStylistWidget = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const messagesEndRef = useRef(null);

  const { getWhatsAppLink } = useSite();
  const { isPinned, togglePin, openTourModal, openSpaceModal } = useMoodboard();
  const location = useLocation();
  const hasStickyPdpBar = location.pathname.startsWith('/products/') && location.pathname !== '/products';

  useEffect(() => {
    if (!open) return;
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open]);

  const buildAdvisorReply = (rawQuery) => {
    const q = rawQuery.toLowerCase();
    const catalog = INITIAL_PRODUCTS.map(enrichProduct);

    // 1. Pincode match
    const pinMatch = rawQuery.match(/\b(\d{6})\b/);
    if (pinMatch) {
      const info = lookupPincodeDelivery(pinMatch[1]);
      return {
        text: `Factory dispatch check for **${info.pincode}** (${info.region}):\n• Transit Timeline: **${info.deliveryDays}**\n• Assembly: **${info.installation}**\n• Freight: ${info.shippingCost}`,
        products: [],
      };
    }

    // 2. 20-person office workstation & chair plan
    if (q.includes('20-person') || q.includes('workstation') || q.includes('office') || q.includes('storewell')) {
      const ws = catalog.find((p) => p.slug === 'linear-4-person-cluster-office-workstation');
      const chair = catalog.find((p) => p.slug === 'ergopro-high-back-mesh-executive-chair');
      const storewell = catalog.find((p) => p.slug === 'atlas-high-grade-steel-office-storewell');
      return {
        text: 'For a **20-Person Corporate Office** direct from Waluj MIDC, our engineers recommend:\n• **5× Linear 4-Person Cluster Workstations** (20 seats with acoustic pinboards & wire troughs)\n• **20× ErgoPro High-Back Mesh Executive Chairs** (BIFMA Class-4 hydraulic lifts)\n• **4× Atlas 20-Gauge Steel Office Storewells** (3-way locking archive storage)\n\nLaunch our **Office Space Configurator** below or pin these items to build your BOQ:',
        actionType: 'space-office',
        products: [ws, chair, storewell].filter(Boolean),
      };
    }

    // 3. School desk benches, tablet chairs & lab furniture
    if (q.includes('school') || q.includes('bench') || q.includes('lab') || q.includes('auditorium') || q.includes('campus')) {
      const bench = catalog.find((p) => p.slug === 'scholastic-dual-student-desk-and-bench');
      const tablet = catalog.find((p) => p.slug === 'scholar-ergonomic-tablet-chair');
      const rack = catalog.find((p) => p.slug === 'nexus-steel-library-lab-rack-system');
      const audi = catalog.find((p) => p.slug === 'civic-tiered-auditorium-seat-with-auto-tip-up');
      return {
        text: 'From **Floor 2 (Educational & Campus Wing)** and our **Ground Auditorium Hall**, all units feature 7-tank phosphated CRCA frames & custom height grades:\n• **Scholastic Steel-Pipe & FRP Dual Benches**\n• **Scholar Tablet Chairs** for lecture halls\n• **Nexus 18G/20G Library & Lab Racks**\n• **Civic Auto Tip-Up Auditorium Seats**\n\nOpen our **Campus Bulk Configurator** to calculate row capacity instantly:',
        actionType: 'space-campus',
        products: [bench, tablet, rack, audi].filter(Boolean).slice(0, 3),
      };
    }

    // 4. Modular kitchen or wardrobe in Pune
    if (q.includes('kitchen') || q.includes('wardrobe') || q.includes('pune') || q.includes('bedroom')) {
      const kitchen = catalog.find((p) => p.slug === 'regalia-acrylic-high-gloss-modular-kitchen');
      const wardrobe = catalog.find((p) => p.slug === 'horizon-sliding-3-door-floor-to-ceiling-wardrobe');
      const bed = catalog.find((p) => p.slug === 'ellora-king-teak-hydraulic-storage-bed');
      return {
        text: 'For **Modular Kitchens, Wardrobes & Bedrooms in Pune**, our **Tapasvi Plaza, Akurdi Showroom** handles site measurement and Waluj MIDC precision fabrication:\n• **IS:710 BWP Marine Ply** kitchens with rollout baskets & Blum hardware\n• **Laminate/Melamine Wardrobes** with lockable compartments\n• **UV-Coated Hydraulic Beds**\n\nConfigure your layout below or inspect Floor 3 pieces:',
        actionType: 'space-home',
        products: [kitchen, wardrobe, bed].filter(Boolean),
      };
    }

    // 5. Visit Akurdi Pune Showroom / Waluj Factory
    if (q.includes('visit') || q.includes('akurdi') || q.includes('waluj') || q.includes('book') || q.includes('tour')) {
      return {
        text: 'You can schedule an **In-Person Walkthrough** or **Live Video Tour** directly at:\n• **Pune Showroom:** Tapasvi Plaza, Mumbai Road, Near Star Bazar, Akurdi, Pune\n• **Manufacturing Unit:** Plot No. L-18/2, In front of Canpack India Ltd, Waluj MIDC, Aurangabad - 431136',
        actionType: 'visit-modal',
        products: [],
      };
    }

    return {
      text: 'I can help you plan office workstations, bulk school benches, auditorium halls, or modular kitchens/wardrobes. Try selecting a prompt above or typing your city pincode (e.g. `411035` or `431136`)!',
      products: [catalog[4], catalog[8], catalog[12]].filter(Boolean),
    };
  };

  const handleSend = (textToSend) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    const reply = buildAdvisorReply(trimmed);
    const stylistMsg = {
      id: `stylist-${Date.now() + 1}`,
      sender: 'stylist',
      ...reply,
    };

    setMessages((prev) => [...prev, userMsg, stylistMsg]);
    if (!textToSend) setInput('');
  };

  const userQueries = messages
    .filter((m) => m.sender === 'user')
    .map((m) => m.text)
    .slice(-3)
    .join(' | ');

  const whatsappContextMsg = userQueries
    ? `Hello Saptashrungi Industries Advisory Desk, I explored your Virtual Furniture Mall and asked: "${userQueries}". Please assist with specifications and pricing.`
    : 'Hello Saptashrungi Industries, I would like project guidance & factory-direct quotation details.';

  return (
    <div
      className={`fixed right-4 sm:right-6 z-40 flex flex-col items-end gap-2.5 ${
        hasStickyPdpBar ? 'bottom-20 lg:bottom-6' : 'bottom-5 lg:bottom-6'
      }`}
    >
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Saptashrungi AI Furniture and Project Advisor"
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            className="w-[calc(100vw-2rem)] sm:w-[400px] max-h-[min(74dvh,540px)] bg-ivory rounded-3xl border border-hairline shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-charcoal text-ivory px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-bronze/25 border border-bronze text-bronze-light flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-heading text-sm font-bold text-ivory">
                    Saptashrungi Project Advisor
                  </h3>
                  <p className="text-[10px] text-bronze-light flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                    Commercial, Campus &amp; Modular Specialist
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI Project Advisor"
                className="p-1.5 rounded-lg text-ivory/75 hover:text-ivory hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick-Start Chips */}
            <div className="px-4 py-2.5 bg-stone border-b border-hairline flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {STARTER_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleSend(chip)}
                  className="text-[11px] font-semibold bg-ivory border border-hairline hover:border-bronze text-charcoal px-2.5 py-1 rounded-full whitespace-nowrap transition-colors cursor-pointer shrink-0"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Conversation Feed */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-stone/60">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                      msg.sender === 'user'
                        ? 'bg-charcoal text-ivory rounded-br-xs'
                        : 'bg-ivory text-charcoal border border-hairline rounded-bl-xs shadow-2xs'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.actionType === 'visit-modal' && (
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        openTourModal('g');
                      }}
                      className="mt-2 inline-flex items-center gap-1.5 bg-bronze text-ivory px-3.5 py-2 rounded-xl text-xs font-bold hover:bg-[#9D7035] transition-colors cursor-pointer"
                    >
                      <Video className="w-3.5 h-3.5" /> Open Showroom &amp; Factory Visit Scheduler
                    </button>
                  )}

                  {msg.actionType?.startsWith('space-') && (
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        openSpaceModal(msg.actionType.replace('space-', ''));
                      }}
                      className="mt-2 inline-flex items-center gap-1.5 bg-bronze text-ivory px-3.5 py-2 rounded-xl text-xs font-bold hover:bg-[#9D7035] transition-colors cursor-pointer"
                    >
                      <Sliders className="w-3.5 h-3.5" /> Launch Interactive Space Configurator
                    </button>
                  )}

                  {msg.products && msg.products.length > 0 && (
                    <div className="mt-2 w-full space-y-2">
                      {msg.products.map((prod) => {
                        const pinned = isPinned(prod._id || prod.slug);
                        return (
                          <div
                            key={prod._id || prod.slug}
                            className="bg-ivory rounded-xl border border-hairline p-2.5 flex items-center gap-2.5 shadow-2xs"
                          >
                            <img
                              src={prod.images?.[0]?.url || `/images/products/${prod.slug}.svg`}
                              alt={prod.name}
                              className="w-12 h-12 rounded-lg object-contain bg-[#EFECE4] p-1 border border-hairline shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <span className="text-[9px] font-bold uppercase tracking-wider text-bronze block">
                                {prod.floorLabel?.split('•')[0] || 'Showroom'}
                              </span>
                              <Link
                                to={`/products/${prod.slug}`}
                                onClick={() => setOpen(false)}
                                className="font-heading text-xs font-bold text-charcoal hover:text-bronze line-clamp-1"
                              >
                                {prod.name}
                              </Link>
                              <span className="text-xs font-bold text-charcoal tabular-nums">
                                {formatINR(prod.price)}
                              </span>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => togglePin(prod)}
                                aria-label={`Pin ${prod.name} to shortlist`}
                                className={`p-1.5 rounded-lg border cursor-pointer ${
                                  pinned
                                    ? 'bg-bronze text-ivory border-bronze'
                                    : 'bg-stone text-charcoal border-hairline hover:border-bronze'
                                }`}
                                title="Pin to Shortlist"
                              >
                                {pinned ? <Check className="w-3 h-3" /> : <Bookmark className="w-3 h-3" />}
                              </button>
                              <Link
                                to={`/products/${prod.slug}`}
                                onClick={() => setOpen(false)}
                                aria-label={`Inspect ${prod.name}`}
                                className="p-1.5 rounded-lg bg-charcoal text-ivory hover:bg-bronze transition-colors"
                              >
                                <ArrowRight className="w-3 h-3" />
                              </Link>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* One-Click Continue on WhatsApp */}
            <div className="px-4 py-2 bg-ivory border-t border-hairline flex items-center justify-between gap-2">
              <span className="text-[10px] text-steel flex items-center gap-1">
                <Truck className="w-3 h-3 text-bronze" /> +91 9673827073
              </span>
              <a
                href={getWhatsAppLink(whatsappContextMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#25D366] text-white px-3 py-1 rounded-full text-[11px] font-bold hover:bg-[#20bd5a] transition-colors"
              >
                <MessageSquare className="w-3 h-3" /> Continue on WhatsApp
              </a>
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 bg-ivory border-t border-hairline flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about office seats, school benches, kitchens or pincode..."
                aria-label="Message AI Project Advisor"
                className="flex-1 px-3.5 py-2 text-xs bg-stone rounded-xl border border-hairline focus:outline-none focus:border-bronze"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="p-2.5 bg-charcoal text-ivory rounded-xl hover:bg-bronze transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Discreet Bottom-Right Floating Concierge Dock */}
      <div className="flex items-center gap-2">
        <a
          href={getWhatsAppLink(whatsappContextMsg)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Direct WhatsApp (+91 9673827073)"
          className="w-11 h-11 rounded-full bg-[#25D366] text-white shadow-lg hover:scale-105 transition-transform flex items-center justify-center"
        >
          <MessageSquare className="w-5 h-5" />
        </a>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Open AI Showroom & Project Advisor"
          className="inline-flex items-center gap-2 bg-charcoal text-ivory border border-bronze/60 px-4 py-3 rounded-full shadow-xl hover:bg-[#2A2825] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-bronze"
        >
          <Sparkles className="w-4 h-4 text-bronze-light" />
          <span className="text-xs font-bold tracking-wide hidden sm:inline">
            Project Advisor
          </span>
        </button>
      </div>
    </div>
  );
};

export default AIStylistWidget;
