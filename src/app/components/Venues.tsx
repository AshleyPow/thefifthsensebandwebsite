import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { GraduationCap, MapPin } from "lucide-react";

const venues = [
  "MCA BKC",
  "ITC Maratha",
  "Mukesh Patel Auditorium",
  "Dublin Square, Phoenix Kurla",
  "Rule 34",
  "Celebrations Club",
];

const fests = [
  { name: "Rooh", year: "2025–26", college: "NMIMS" },
  { name: "Visions", year: "2024", college: "SIES" },
  { name: "ZEAL", year: "2024", college: "VCET" },
  { name: "Y-Talks", year: "2024", college: "Narayana" },
  { name: "TechSpark", year: "2024", college: "Mithibai" },
  { name: "Simrations", year: "2024", college: "Sydenham" },
];

export function Venues() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="venues" className="py-24 px-6 bg-[#0A0A0A]" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Only the heading animates; the lists stay visible even if IntersectionObserver misfires on mobile. */}
        <motion.div
          initial={false}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0.001, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#b5da26] text-sm uppercase tracking-[0.3em] font-semibold">
            On Stage
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mt-4 mb-6">Where We've Played</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#b5da26] to-[#FF4DA6] mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Venues */}
          <div>
            <h3 className="flex items-center gap-3 text-sm uppercase tracking-[0.25em] text-gray-400 font-semibold mb-6">
              <MapPin size={18} className="text-[#b5da26]" />
              Notable Venues
            </h3>
            <ul className="grid grid-cols-2 gap-3 sm:gap-4">
              {venues.map((venue, i) => (
                <li
                  key={venue}
                  className="group relative overflow-hidden rounded-lg border border-white/10 bg-[#141414] p-4 sm:p-6 min-h-[104px] sm:min-h-[112px] lg:min-h-[132px] flex items-end hover:border-[#b5da26]/50 transition-colors"
                >
                  <span
                    aria-hidden
                    className="absolute top-3 right-4 text-xs sm:text-sm font-mono text-white/20 group-hover:text-[#b5da26] transition-colors"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base sm:text-xl md:text-2xl font-bold leading-tight">{venue}</span>
                  <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-[#b5da26] to-[#FF4DA6] group-hover:w-full transition-all duration-500" />
                </li>
              ))}
            </ul>
          </div>

          {/* Fests — styled as a festival lineup */}
          <div>
            <h3 className="flex items-center gap-3 text-sm uppercase tracking-[0.25em] text-gray-400 font-semibold mb-6">
              <GraduationCap size={18} className="text-[#FF4DA6]" />
              College Fests
            </h3>
            <ul className="border-t border-white/10">
              {fests.map((fest) => (
                <li
                  key={fest.name}
                  className="group flex items-baseline justify-between gap-4 py-5 border-b border-white/10"
                >
                  <div className="min-w-0">
                    <span className="text-2xl md:text-3xl font-bold group-hover:text-[#FF4DA6] transition-colors">
                      {fest.name}
                    </span>
                    <span className="ml-3 text-gray-400">{fest.college}</span>
                  </div>
                  <span className="shrink-0 rounded-full border border-[#FF4DA6]/40 px-3 py-1 text-sm text-[#FF4DA6] tabular-nums">
                    {fest.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
