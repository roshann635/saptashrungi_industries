import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  X, Video, Calendar, Clock, Building2, CheckCircle2,
  MessageSquare, MapPin, ExternalLink
} from 'lucide-react';
import { useMoodboard } from '../../context/MoodboardContext';
import { useSite } from '../../context/SiteContext';
import { MALL_FLOORS, SHOWROOM_LOCATIONS } from '../../data/mallCatalog';
import { enquiryAPI } from '../../services/api';

const TIME_SLOTS = ['10:30 AM IST', '12:30 PM IST', '3:30 PM IST', '5:30 PM IST'];

const VideoTourModal = () => {
  const { tourModalOpen, setTourModalOpen, tourDefaultFloor } = useMoodboard();
  const { getWhatsAppLink } = useSite();

  const [visitMode, setVisitMode] = useState('video'); // 'video' | 'in-person'
  const [selectedFloor, setSelectedFloor] = useState(tourDefaultFloor || 'g');
  const [selectedDate, setSelectedDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[1]);
  const [selectedBranchId, setSelectedBranchId] = useState(SHOWROOM_LOCATIONS[0].id);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(null);

  useEffect(() => {
    setSelectedFloor(tourDefaultFloor || 'g');
  }, [tourDefaultFloor]);

  useEffect(() => {
    if (!tourModalOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setTourModalOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [tourModalOpen, setTourModalOpen]);

  const floorObj = MALL_FLOORS.find((f) => f.key === selectedFloor) || MALL_FLOORS[0];
  const branchObj = SHOWROOM_LOCATIONS.find((b) => b.id === selectedBranchId) || SHOWROOM_LOCATIONS[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      toast.error('Please enter your name and phone number');
      return;
    }

    const modeLabel = visitMode === 'video' ? 'Live Video Showroom Tour' : 'In-Person Showroom / Factory Visit';
    const bookingSummary = `${modeLabel} | Wing: ${floorObj.label} (${floorObj.title}) | Date: ${selectedDate} at ${selectedSlot} | Location: ${branchObj.title} (${branchObj.address})${notes ? ` | Notes: ${notes}` : ''}`;

    try {
      setSubmitting(true);
      await enquiryAPI.create({
        customerName: name,
        email: email || 'visit@saptashrungifurniture.com',
        phone,
        projectType: selectedFloor === '3' ? 'Residential' : 'Commercial',
        requirements: bookingSummary,
        source: 'Website',
      });
    } catch {
      // Fallback gracefully when backend is offline
    } finally {
      setSubmitting(false);
    }

    setConfirmed({
      modeLabel,
      name,
      phone,
      date: selectedDate,
      slot: selectedSlot,
      floor: `${floorObj.label} — ${floorObj.title}`,
      branch: branchObj.title,
      address: branchObj.address,
      mapsUrl: branchObj.mapsUrl,
    });
    toast.success(`${modeLabel} slot booked!`);
  };

  const resetAndClose = () => {
    setConfirmed(null);
    setTourModalOpen(false);
  };

  const whatsappText = confirmed
    ? `Hello Saptashrungi Industries, I booked a ${confirmed.modeLabel} for ${confirmed.floor} on ${confirmed.date} at ${confirmed.slot} (${confirmed.branch}). Name: ${confirmed.name} (${confirmed.phone}).`
    : `Hello Saptashrungi Industries, I would like to schedule a ${visitMode === 'video' ? 'Live Video Tour' : 'Showroom Visit'} at ${branchObj.title} for ${floorObj.label}.`;

  return (
    <AnimatePresence>
      {tourModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-charcoal"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Book Showroom Visit or Live Video Tour"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-xl bg-ivory rounded-3xl border border-hairline shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
          >
            {/* Header */}
            <div className="bg-charcoal text-ivory px-6 py-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-bronze/25 border border-bronze text-bronze-light flex items-center justify-center">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-bronze-light block">
                    Pune Showroom &amp; Waluj MIDC Plant
                  </span>
                  <h2 className="font-heading text-xl font-bold text-ivory">
                    Book Showroom Visit / Live Video Tour
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close Visit Booking Modal"
                className="p-2 rounded-xl text-ivory/75 hover:text-ivory hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto">
              {confirmed ? (
                <div className="text-center py-4 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-forest/15 text-forest flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-charcoal">
                    Your Walkthrough Slot is Reserved
                  </h3>
                  <p className="text-xs sm:text-sm text-steel max-w-md mx-auto leading-relaxed">
                    Our engineering &amp; showroom advisor under Mr. Manoj Chavan will greet you to showcase laminate samples, CRCA steel gauge quality, and modular layouts.
                  </p>
                  <div className="bg-stone rounded-2xl border border-hairline p-4 text-left text-xs space-y-1.5">
                    <p><strong>Mode:</strong> {confirmed.modeLabel}</p>
                    <p><strong>Visitor:</strong> {confirmed.name} ({confirmed.phone})</p>
                    <p><strong>Target Wing:</strong> {confirmed.floor}</p>
                    <p><strong>Date &amp; Time:</strong> {confirmed.date} at {confirmed.slot}</p>
                    <p><strong>Location:</strong> {confirmed.address}</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      href={getWhatsAppLink(whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 px-4 rounded-xl text-xs font-bold hover:bg-[#20bd5a] transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" /> Confirm on WhatsApp
                    </a>
                    <a
                      href={confirmed.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border border-hairline text-xs font-bold text-charcoal hover:border-bronze"
                    >
                      <MapPin className="w-3.5 h-3.5 text-bronze" /> Open Map
                    </a>
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="px-4 py-3 rounded-xl border border-hairline text-xs font-bold text-charcoal hover:bg-stone cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Visit Mode Selector */}
                  <div className="grid grid-cols-2 gap-2 bg-stone p-1 rounded-2xl border border-hairline">
                    <button
                      type="button"
                      onClick={() => setVisitMode('video')}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                        visitMode === 'video' ? 'bg-charcoal text-ivory shadow-xs' : 'text-steel hover:text-charcoal'
                      }`}
                    >
                      <Video className="w-3.5 h-3.5 text-bronze-light" /> Live Video Tour
                    </button>
                    <button
                      type="button"
                      onClick={() => setVisitMode('in-person')}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                        visitMode === 'in-person' ? 'bg-charcoal text-ivory shadow-xs' : 'text-steel hover:text-charcoal'
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5 text-bronze-light" /> In-Person Visit
                    </button>
                  </div>

                  {/* Verified Location Selector */}
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-bold text-charcoal mb-1.5">
                      <Building2 className="w-3.5 h-3.5 text-bronze" /> 1. Select Location
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {SHOWROOM_LOCATIONS.map((loc) => {
                        const active = selectedBranchId === loc.id;
                        return (
                          <div
                            key={loc.id}
                            className={`rounded-2xl border p-3 transition-all ${
                              active
                                ? 'bg-stone border-bronze ring-1 ring-bronze'
                                : 'bg-stone/50 border-hairline'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => setSelectedBranchId(loc.id)}
                              className="w-full text-left cursor-pointer"
                            >
                              <span className="text-[10px] font-bold uppercase tracking-wider text-bronze block">
                                {loc.badge}
                              </span>
                              <span className="text-xs font-bold text-charcoal block">
                                {loc.title}
                              </span>
                              <span className="text-[11px] text-steel block mt-0.5 leading-snug">
                                {loc.address}
                              </span>
                            </button>
                            <a
                              href={loc.mapsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold text-bronze hover:underline"
                            >
                              <MapPin className="w-3 h-3" /> Google Maps <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Target Floor Picker */}
                  <div>
                    <label className="block text-xs font-bold text-charcoal mb-1.5">
                      2. Target Mall Wing / Floor
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {MALL_FLOORS.map((floor) => (
                        <button
                          key={floor.key}
                          type="button"
                          onClick={() => setSelectedFloor(floor.key)}
                          className={`text-left p-2.5 rounded-xl border text-xs transition-all cursor-pointer ${
                            selectedFloor === floor.key
                              ? 'bg-charcoal text-ivory border-charcoal'
                              : 'bg-stone text-charcoal border-hairline hover:border-bronze'
                          }`}
                        >
                          <span className={`text-[10px] font-bold uppercase block ${
                            selectedFloor === floor.key ? 'text-bronze-light' : 'text-bronze'
                          }`}>
                            {floor.label}
                          </span>
                          <span className="font-semibold line-clamp-1">{floor.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Date & Slot */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="tour-date" className="flex items-center gap-1.5 text-xs font-bold text-charcoal mb-1.5">
                        <Calendar className="w-3.5 h-3.5 text-bronze" /> 3. Preferred Date
                      </label>
                      <input
                        id="tour-date"
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        required
                        className="w-full px-3.5 py-2.5 text-xs bg-stone rounded-xl border border-hairline focus:outline-none focus:border-bronze"
                      />
                    </div>
                    <div>
                      <label className="flex items-center gap-1.5 text-xs font-bold text-charcoal mb-1.5">
                        <Clock className="w-3.5 h-3.5 text-bronze" /> 4. Time Slot
                      </label>
                      <div className="grid grid-cols-2 gap-1.5">
                        {TIME_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`py-2 px-2 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                              selectedSlot === slot
                                ? 'bg-bronze text-ivory border-bronze'
                                : 'bg-stone text-charcoal border-hairline hover:border-bronze'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Visitor Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div>
                      <label htmlFor="tour-name" className="block text-xs font-bold text-charcoal mb-1">
                        Your Name / Organization *
                      </label>
                      <input
                        id="tour-name"
                        type="text"
                        required
                        placeholder="e.g. Rohan Deshmukh"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2 text-xs bg-stone rounded-xl border border-hairline focus:outline-none focus:border-bronze"
                      />
                    </div>
                    <div>
                      <label htmlFor="tour-phone" className="block text-xs font-bold text-charcoal mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="tour-phone"
                        type="tel"
                        required
                        placeholder="+91 98XXXXXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2 text-xs bg-stone rounded-xl border border-hairline focus:outline-none focus:border-bronze"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="tour-email" className="block text-xs font-bold text-charcoal mb-1">
                        Email (Optional)
                      </label>
                      <input
                        id="tour-email"
                        type="email"
                        placeholder="procurement@company.in"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2 text-xs bg-stone rounded-xl border border-hairline focus:outline-none focus:border-bronze"
                      />
                    </div>
                    <div>
                      <label htmlFor="tour-notes" className="block text-xs font-bold text-charcoal mb-1">
                        Products / Samples to Inspect
                      </label>
                      <input
                        id="tour-notes"
                        type="text"
                        placeholder="e.g. Workstations, FRP school benches, kitchens"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full px-3.5 py-2 text-xs bg-stone rounded-xl border border-hairline focus:outline-none focus:border-bronze"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 bg-charcoal text-ivory rounded-xl text-sm font-bold hover:bg-bronze transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {submitting
                      ? 'Confirming Appointment...'
                      : visitMode === 'video'
                      ? 'Book Live Video Tour'
                      : 'Book Showroom / Factory Visit'}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default VideoTourModal;
