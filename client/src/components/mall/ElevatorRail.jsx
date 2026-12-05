import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers } from 'lucide-react';
import { MALL_FLOORS } from '../../data/mallCatalog';

const ElevatorRail = () => {
  const [activeFloor, setActiveFloor] = useState('g');
  const [glidingFloor, setGlidingFloor] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    const sections = MALL_FLOORS.map((f) => document.getElementById(f.sectionId)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const found = MALL_FLOORS.find((f) => f.sectionId === visible[0].target.id);
          if (found) setActiveFloor(found.key);
        }
      },
      {
        rootMargin: '-22% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => {
      observer.disconnect();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const scrollToFloor = (floor) => {
    setActiveFloor(floor.key);
    setGlidingFloor(floor);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setGlidingFloor(null), 1800);

    const el = document.getElementById(floor.sectionId);
    if (el) {
      const yOffset = -84;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Subtle Floor Transition Indicator */}
      <AnimatePresence>
        {glidingFloor && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            aria-live="polite"
            className="fixed top-24 left-1/2 -translate-x-1/2 z-40 bg-charcoal/95 text-ivory px-4 py-2 rounded-full border border-bronze/60 shadow-2xl flex items-center gap-2 text-xs pointer-events-none"
          >
            <Layers className="w-3.5 h-3.5 text-bronze-light" />
            <span className="font-bold text-bronze-light">{glidingFloor.label}:</span>
            <span className="font-medium truncate max-w-[210px] sm:max-w-none">
              {glidingFloor.title}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Sticky Right Elevator Rail */}
      <nav
        aria-label="Showroom Floor Elevator Navigation"
        className="hidden lg:flex fixed right-4 xl:right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-1.5 bg-ivory/92 backdrop-blur-md border border-hairline rounded-full py-3 px-1.5 shadow-lg"
      >
        <span className="text-[9px] font-bold uppercase tracking-widest text-steel mb-1 px-1">
          Floor
        </span>
        {MALL_FLOORS.map((floor) => {
          const isActive = activeFloor === floor.key;
          return (
            <div key={floor.key} className="relative group">
              <button
                type="button"
                onClick={() => scrollToFloor(floor)}
                aria-label={`Jump to ${floor.label}: ${floor.title}`}
                aria-current={isActive ? 'true' : undefined}
                className={`w-10 h-10 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center justify-center focus-visible:outline-2 focus-visible:outline-bronze tabular-nums ${
                  isActive
                    ? 'bg-bronze text-ivory shadow-md scale-105 ring-2 ring-charcoal/20'
                    : 'text-charcoal/80 hover:bg-hairline/70 hover:text-charcoal'
                }`}
              >
                {floor.code}
              </button>

              <div
                role="tooltip"
                className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-all duration-200 translate-x-2 group-hover:translate-x-0 absolute right-13 top-1/2 -translate-y-1/2 bg-charcoal text-ivory px-3.5 py-2 rounded-xl shadow-xl whitespace-nowrap border border-bronze/40"
              >
                <span className="block text-[10px] font-bold uppercase tracking-widest text-bronze-light">
                  {floor.label}
                </span>
                <span className="block text-xs font-semibold">{floor.title}</span>
              </div>
            </div>
          );
        })}
      </nav>

      {/* Mobile & Tablet Compact Floor Jumper */}
      <nav
        aria-label="Mobile Showroom Floor Switcher"
        className="lg:hidden sticky top-[60px] z-30 bg-ivory/95 backdrop-blur-md border-b border-hairline px-3 py-2 shadow-2xs"
      >
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <span className="text-[10px] font-bold uppercase tracking-wider text-steel shrink-0 mr-1">
            Floors:
          </span>
          {MALL_FLOORS.map((floor) => {
            const isActive = activeFloor === floor.key;
            return (
              <button
                key={floor.key}
                type="button"
                onClick={() => scrollToFloor(floor)}
                className={`px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-colors shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-bronze text-ivory'
                    : 'bg-stone text-charcoal/85 border border-hairline hover:border-bronze'
                }`}
              >
                {floor.code} &bull; {floor.title.split(' ')[0]}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};

export default ElevatorRail;
