import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, Quote, Star } from "lucide-react";
import { getYoutubeVideoId, youtubeEmbedSrc, youtubeThumbnailUrl } from "./Videos";

/** Paste the YouTube link of the testimonial reel here. Empty = video column hidden. */
const TESTIMONIAL_REEL_URL = "https://www.youtube.com/shorts/X_eXf1F8Wps";
/** true for a vertical reel/Short (9:16), false for a regular 16:9 video */
const REEL_IS_VERTICAL = true;

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  // Mobile browsers sometimes fail to trigger IntersectionObserver reliably,
  // which can leave the testimonials at `opacity: 0` forever.
  // Fallback: always show content on small screens.
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(max-width: 1024px)").matches;
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 1024px)");
    const handleChange = () => setIsMobile(mq.matches);

    handleChange();

    // Safari fallback for older versions
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", handleChange);
      return () => mq.removeEventListener("change", handleChange);
    }
    mq.addListener(handleChange);
    return () => mq.removeListener(handleChange);
  }, []);

  const [forceShow, setForceShow] = useState(false);

  useEffect(() => {
    // Safety net: if IntersectionObserver never flips `isInView` (seen on some mobiles),
    // don't let the section stay invisible forever.
    if (typeof window === "undefined") return;
    if (isInView) return;

    const t = window.setTimeout(() => setForceShow(true), 1500);
    return () => window.clearTimeout(t);
  }, [isInView]);

  const showContent = isMobile || isInView || forceShow;

  const testimonials = [
    {
      quote: "The Fifth Sense played at our wedding reception, and I must say they were simply amazing. They got just the right amount of balance of elegance and energy, making the event lively yet never too much. Their music selection and transitions were smooth, and their band members were very professional to work with. One of the best parts of our reception night.",
      author: "Dr. Azhar Zojwalla",
      role: "Groom",
      company: "Wedding",
      rating: 5,
    },
    {
      quote: "What we needed was a band that could keep everyone dancing and The Fifth Sense did just that. Right from Bollywood numbers to rock, they were able to read the audience really well. Even today our friends talk about their performance because it really turned out to be a complete concert experience.",
      author: "Janavi Zojwalla",
      role: "Bride",
      company: "Wedding",
      rating: 5,
    },
    {
      quote: "The Fifth Sense didn’t just perform at my daughter’s wedding, they completely elevated the experience. From the first song to the last, they created an atmosphere that felt personal, energetic, and memorable. They were also incredibly easy to work with throughout, which made a big difference during the planning process. Highly recommended for anyone looking to add something special to their event.",
      author: "Mahesh Tapase",
      role: "Owner",
      company: "Private Event",
      rating: 5,
    },
    {
      quote: "The Fifth Sense was a great addition to our corporate event. They were punctual, well-prepared, and easy to coordinate with from a production standpoint. Their performance was engaging without being intrusive, which worked perfectly for our audience. We would definitely consider working with them again.",
      author: "Yashvardhan Sakhalkar",
      role: "Party Host",
      company: "Private Event",
      rating: 5,
    },
  ];

  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const reelId = TESTIMONIAL_REEL_URL ? getYoutubeVideoId(TESTIMONIAL_REEL_URL) : null;
  const current = testimonials[active];
  const go = (dir: number) =>
    setActive((i) => (i + dir + testimonials.length) % testimonials.length);
  const initials = (name: string) =>
    name.replace(/^Dr\.\s*/, "").split(" ").map((w) => w[0]).slice(0, 2).join("");

  const fadeUp = (delay = 0) => ({
    initial: false as const,
    animate: showContent ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 },
    transition: { duration: 0.6, delay: isMobile ? 0 : delay },
  });

  return (
    <section id="testimonials" className="py-24 px-6 bg-[#0A0A0A] relative overflow-hidden" ref={ref}>
      {/* soft brand glow behind the feature */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full bg-[#b5da26]/5 blur-[120px]" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div {...fadeUp()} className="text-center mb-16">
          <span className="text-[#b5da26] text-sm uppercase tracking-[0.3em] font-semibold">
            What People Say
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mt-4 mb-6">Testimonials</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#b5da26] to-[#FF4DA6] mx-auto" />
        </motion.div>

        <div
          className={
            reelId && REEL_IS_VERTICAL
              ? "grid lg:grid-cols-[minmax(0,360px)_1fr] gap-10 lg:gap-16 items-center"
              : "grid gap-12"
          }
        >
          {reelId && (
            <motion.div
              {...fadeUp(0.1)}
              className={`relative mx-auto w-full rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(181,218,38,0.15)] bg-black ${
                REEL_IS_VERTICAL ? "max-w-[360px] aspect-[9/16]" : "max-w-5xl aspect-video"
              }`}
            >
              {playing ? (
                <iframe
                  title="The Fifth Sense client testimonials"
                  src={youtubeEmbedSrc(reelId)}
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  className="group absolute inset-0 w-full h-full text-left"
                  aria-label="Play testimonial reel"
                >
                  <img
                    src={youtubeThumbnailUrl(reelId)}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/10" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="relative flex items-center justify-center">
                      <span className="absolute w-20 h-20 rounded-full bg-[#b5da26]/40 animate-ping" />
                      <span className="relative w-20 h-20 rounded-full bg-[#b5da26] flex items-center justify-center group-hover:scale-110 transition-transform shadow-[0_0_30px_rgba(181,218,38,0.5)]">
                        <Play size={32} className="text-[#0A0A0A] ml-1" fill="currentColor" />
                      </span>
                    </span>
                  </div>
                  <div className="absolute bottom-0 inset-x-0 p-6">
                    <span className="text-[#FF4DA6] text-xs uppercase tracking-[0.25em] font-semibold">
                      Watch the reel
                    </span>
                    <p className="text-xl font-bold mt-1">Hear it from our clients</p>
                  </div>
                </button>
              )}
            </motion.div>
          )}

          {/* Written testimonials carousel */}
          <motion.div {...fadeUp(0.2)} className="w-full max-w-3xl mx-auto lg:mx-0 justify-self-center">
            <div className="flex items-center gap-3 mb-8 text-sm text-gray-400">
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} className="text-[#FF4DA6] fill-[#FF4DA6]" />
                ))}
              </div>
              <span>
                <span className="text-white font-semibold">5.0</span> from every client review
              </span>
            </div>

            <div className="relative min-h-[300px] md:min-h-[260px]">
              <Quote size={72} className="absolute -top-4 -left-2 text-[#b5da26] opacity-15" />
              <AnimatePresence mode="wait">
                <motion.figure
                  key={active}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.35 }}
                  className="relative"
                >
                  <blockquote className="text-xl md:text-2xl leading-relaxed text-gray-200 font-light">
                    {current.quote}
                  </blockquote>
                  <figcaption className="mt-8">
                    <div className="font-bold text-lg">{current.author}</div>
                    <div className="text-sm text-gray-400">
                      {current.role} · <span className="text-[#b5da26]">{current.company}</span>
                    </div>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="mt-10 pt-8 border-t border-white/10 flex items-center justify-between gap-4">
              <div className="flex gap-2" role="tablist" aria-label="Choose a testimonial">
                {testimonials.map((t, i) => (
                  <button
                    key={t.author}
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    aria-label={t.author}
                    title={t.author}
                    onClick={() => setActive(i)}
                    className={`w-11 h-11 rounded-full border-2 text-sm font-bold transition-all ${
                      i === active
                        ? "bg-[#b5da26] text-[#0A0A0A] border-[#b5da26]"
                        : "bg-[#1a1a1a] text-gray-400 border-[#0A0A0A] hover:text-white"
                    }`}
                  >
                    {initials(t.author)}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-500 tabular-nums">
                  {String(active + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
                </span>
                {[-1, 1].map((dir) => (
                  <button
                    key={dir}
                    type="button"
                    onClick={() => go(dir)}
                    aria-label={dir < 0 ? "Previous testimonial" : "Next testimonial"}
                    className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:border-[#FF4DA6] hover:text-[#FF4DA6] transition-colors"
                  >
                    {dir < 0 ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
