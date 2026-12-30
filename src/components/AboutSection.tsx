import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import Rx7LineArt from './Rx7LineArt';

interface GalleryItem {
  type: 'image' | 'video';
  /** File name (or path) relative to the public folder */
  src: string;
  alt: string;
  /** Shown in the text box beneath the media in the lightbox */
  description: string;
}

interface BeyondCodeEntry {
  number: string;
  title: string;
  meta: string;
  body: string;
  gallery: GalleryItem[];
}

const BEYOND_CODE: BeyondCodeEntry[] = [
  {
    number: '01',
    title: 'Speedcubing',
    meta: 'Sub-10',
    body:
      "I've been speedcubing since I was a child, and currently average sub-10. I did it casually, up until the last year of high school, when I decided that I seriously wanted to improve. That pushed me to finally memorize full OLL and PLL, which I had been putting off until then. I also worked on my look-ahead, allowing me to achieve more fluid transitions between my F2L pairs. Now, I'm working on my execution and fingertricks to achieve higher TPS.",
    gallery: [
      {
        type: 'video',
        src: 'Sub 10 With Keyhole.mp4',
        alt: 'Sub-10 second Rubik\u2019s Cube solve using the keyhole method',
        description:
          'I taught myself keyhole, a technique where you rotate the bottom layer during the F2L (First 2 Layers) stage of the solve, which is an efficiency way to avoid rotations. It also looks very flashy, which is another reason why I like using it so much.',
      },
    ],
  },
  {
    number: '02',
    title: 'Video Gaming',
    meta: 'Master ranked Ken main',
    body:
      "I have been gaming for as long as I can remember. A couple of my favourite games and series include MarioKart Wii, Need for Speed, Assassin's Creed, Sonic the Hedgehog, Batman Arkham, and Dying Light. After finishing IB exams in high school, I also picked up fighting games. I played my father's copy of Street Fighter 4 and 5, and later began playing Street Fighter 6, where I am a master ranked Ken main (1500's MR, top 5% of the ranked playerbase). I have mained Ken in every Street Fighter game that I play, because I like the flaming visual effects and aggressive playstyle. In Street Fighter 3: Third Strike, I also dabble with Ryu and Akuma as my off-mains.",
    gallery: [
      {
        type: 'video',
        src: 'Ken vs Arjun.mp4',
        alt: 'Ken versus Arjun in Street Fighter 6',
        description:
          'A ranked match against Arjun.',
      },
      {
        type: 'video',
        src: 'Ken vs Luke Comeback.mp4',
        alt: 'Ken versus Luke comeback in Street Fighter 6',
        description:
          'A comeback against a Luke player.',
      },
      {
        type: 'video',
        src: 'Ken vs Zangief - Double Perfect KO.mp4',
        alt: 'Ken versus Zangief double perfect KO in Street Fighter 6',
        description:
          'A perfect KO against a Zangief player.',
      },
      {
        type: 'video',
        src: 'Ken vs Akuma Comeback.mp4',
        alt: 'Ken versus Akuma comeback in Street Fighter 6',
        description:
          'A comeback against an Akuma player. On top of having solid fundamentals, confidence and the ability to handle your nerves are both incredibly important.',
      },
    ],
  },
  {
    number: '03',
    title: 'Running',
    meta: '5K / 19:15',
    body:
      "I began running solely for the exercise, but I fell in love with it because I liked the idea of pushing myself to become as fast as possible. Just like speedcubing, and in some of the games I play, I like the thrill of pushing myself to achieve high speeds, whether it's turning a cube faster than the eye can process, or completing a Sonic level in the shortest time possible. Naturally, running followed. I was a co-captain for the cross country team in high school, and I still run for the love of it. Current 5k time is just under 20 minutes, record is 19:15.",
    gallery: [
      {
        type: 'image',
        src: 'Sunset.jpg',
        alt: 'Sunset on one of my running routes',
        description:
          'A picture of the sunset while running along the Coquitlam river',
      },
    ],
  },
  {
    number: '04',
    title: 'Cars',
    meta: 'Click here and scroll right to hear the exhaust!',
    body:
      "I'm a huge car enthusiast, and my favourite car of all time is the Mazda RX7 FD3S. My first exposure to cars was the Cars movie, then playing Need for Speed, and later the Fast and Furious franchise. That's the RX7 up there! It was captured in photo mode from a drifting game called FR Legends, where I built my dream car in game, an RX7 with an RE Amemiya body kit. I included aspects of my father's 2001 Honda Prelude in real life, namely the white exterior, gold painted rims, and carbon fiber hood.",
    gallery: [
      {
        type: 'image',
        src: 'Prelude.jpg',
        alt: 'White Honda Prelude with gold rims and a carbon fiber hood',
        description:
          "My father's 2001 Honda Prelude. White exterior, gold painted rims, carbon fiber hood. The real-life details I carried over into my in-game RX-7 build.",
      },
      {
        type: 'video',
        src: 'Revving.mp4',
        alt: 'Revving the engine of a Honda Prelude',
        description:
          "Revving my father's Prelude.",
      },
    ],
  },
];

function GalleryMedia({ item, onOpen }: { item: GalleryItem; onOpen: () => void }) {
  const src = `${import.meta.env.BASE_URL}${encodeURI(item.src)}`;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`Open media: ${item.alt}`}
      className="group relative block aspect-video w-full cursor-pointer overflow-hidden border border-[#27272A] bg-[#0B0B0B] text-left transition-colors hover:border-neutral-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2A9D8F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
    >
      {item.type === 'video' ? (
        <video
          className="h-full w-full object-cover"
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        />
      ) : (
        <img
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          src={src}
          alt={item.alt}
          loading="lazy"
        />
      )}
      <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
        <span className="flex items-center gap-2 border border-neutral-500 bg-black/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-100">
          <Maximize2 className="h-3 w-3" />
          View
        </span>
      </span>
    </button>
  );
}

interface MediaLightboxProps {
  entryNumber: string;
  entryTitle: string;
  items: GalleryItem[];
  initialIndex: number;
  onClose: () => void;
}

function MediaLightbox({
  entryNumber,
  entryTitle,
  items,
  initialIndex,
  onClose,
}: MediaLightboxProps) {
  const [index, setIndex] = React.useState(initialIndex);
  const item = items[Math.min(index, items.length - 1)];
  const src = `${import.meta.env.BASE_URL}${encodeURI(item.src)}`;
  const hasMultiple = items.length > 1;

  // Arrow keys cycle through the gallery
  React.useEffect(() => {
    if (!hasMultiple) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setIndex((prev) => (prev + 1) % items.length);
      if (e.key === 'ArrowLeft') setIndex((prev) => (prev - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasMultiple, items.length]);

  const goTo = (direction: number) =>
    setIndex((prev) => (prev + direction + items.length) % items.length);

  // Start with sound on; only fall back to muted autoplay if the browser blocks it
  const videoRef = React.useRef<HTMLVideoElement>(null);
  React.useEffect(() => {
    if (item.type !== 'video') return;
    const video = videoRef.current;
    if (!video) return;

    video.volume = 1;
    video.muted = false;
    video.play().catch(() => {
      video.muted = true;
      video.play().catch(() => {});
    });
  }, [item.type, src]);

  return (
    <motion.div
      data-testid="gallery-lightbox-backdrop"
      className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      <motion.div
        data-testid="gallery-lightbox"
        role="dialog"
        aria-modal="true"
        aria-label={`${entryTitle} media`}
        className="relative my-auto w-full max-w-[960px]"
        initial={{ opacity: 0, y: 32, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          data-testid="gallery-lightbox-close"
          onClick={onClose}
          autoFocus
          aria-label="Close"
          className="absolute right-0 -top-2 z-10 flex -translate-y-full items-center gap-2 border border-neutral-700 bg-black/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-200 transition-colors hover:bg-white hover:text-black md:-top-3"
        >
          <X className="h-3.5 w-3.5" />
          Close
        </button>

        <div className="relative border border-[#27272A] bg-black">
          {item.type === 'video' ? (
            <video
              key={src}
              ref={videoRef}
              className="max-h-[65vh] w-full bg-black object-contain"
              src={src}
              autoPlay
              loop
              controls
              playsInline
              aria-label={item.alt}
            />
          ) : (
            <img
              className="max-h-[65vh] w-full bg-black object-contain"
              src={src}
              alt={item.alt}
            />
          )}

          {hasMultiple && (
            <>
              <button
                type="button"
                data-testid="gallery-lightbox-prev"
                onClick={() => goTo(-1)}
                aria-label="Previous media"
                className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center border border-neutral-600 bg-black/70 text-neutral-200 backdrop-blur transition-colors hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2A9D8F] md:left-3 md:h-10 md:w-10"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                data-testid="gallery-lightbox-next"
                onClick={() => goTo(1)}
                aria-label="Next media"
                className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center border border-neutral-600 bg-black/70 text-neutral-200 backdrop-blur transition-colors hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2A9D8F] md:right-3 md:h-10 md:w-10"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Description box — edit the `description` field in BEYOND_CODE above */}
        <div className="mt-3 border border-[#27272A] bg-[#121212] px-5 py-4 md:px-6 md:py-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-500">
              /{entryNumber} — {entryTitle}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-600">
              {hasMultiple
                ? `${String(Math.min(index, items.length - 1) + 1).padStart(2, '0')} / ${String(
                    items.length,
                  ).padStart(2, '0')}`
                : item.type}
            </span>
          </div>
          <p className="mt-3 max-w-[75ch] text-sm leading-relaxed text-neutral-300">
            {item.description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

interface AboutSectionProps {
  onClose?: () => void;
}

export default function AboutSection({ onClose }: AboutSectionProps) {
  const [activeMedia, setActiveMedia] = React.useState<{
    items: GalleryItem[];
    index: number;
    number: string;
    title: string;
  } | null>(null);

  // Lock the About overlay's scroll while the lightbox is open and close on Escape
  React.useEffect(() => {
    if (!activeMedia) return;

    const container = document.getElementById('about-section-full');
    const previousOverflow = container?.style.overflow ?? '';
    if (container) container.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveMedia(null);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (container) container.style.overflow = previousOverflow;
    };
  }, [activeMedia]);

  return (
    <motion.section
      id="about-section-full"
      data-lenis-prevent=""
      className="fixed inset-0 z-40 overflow-y-auto overflow-x-hidden bg-[#080808]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Blueprint grid background - matching Hero */}
      <BlueprintGrid />

      {/* ---------- About Me hero ---------- */}
      <div className="relative flex h-screen min-h-[640px] w-full items-center justify-center overflow-hidden">

      {/* Traced RX-7 line art - animated white-line hero visual */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <Rx7LineArt className="h-auto w-[min(112vw,118vh)] max-h-full [mask-image:radial-gradient(closest-side,#000_58%,rgba(0,0,0,0.55)_78%,transparent_100%)] [-webkit-mask-image:radial-gradient(closest-side,#000_58%,rgba(0,0,0,0.55)_78%,transparent_100%)]" />
      </div>

      <div className="pointer-events-none absolute inset-0 z-30 select-none">
        {/* "About Me" wordmark - similar to Hero's name layout */}
        <div className="absolute left-6 top-[21%] md:left-14 md:top-[17%]">
          <div className="relative">
            {/* Echo layers - multiple strokes with increasing offset */}
            <span aria-hidden="true" className="text-stroke absolute left-10 top-10 font-display text-[17vw] font-bold uppercase leading-[0.85] tracking-[0.08em] md:text-[11vw]" style={{ opacity: 0.15 }}>
              About
            </span>
            <span aria-hidden="true" className="text-stroke absolute left-7 top-7 font-display text-[17vw] font-bold uppercase leading-[0.85] tracking-[0.08em] md:text-[11vw]" style={{ opacity: 0.25 }}>
              About
            </span>
            <span aria-hidden="true" className="text-stroke absolute left-4 top-4 font-display text-[17vw] font-bold uppercase leading-[0.85] tracking-[0.08em] md:text-[11vw]" style={{ opacity: 0.35 }}>
              About
            </span>
            <h1 className="relative font-display text-[17vw] font-bold uppercase leading-[0.85] tracking-[0.08em] text-[#F5F5F7] md:text-[11vw]">
              <motion.span
                className="block"
                initial={{ y: '115%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              >
                About
              </motion.span>
            </h1>
          </div>
        </div>
        <div className="absolute bottom-[15%] right-6 text-right md:bottom-[17%] md:right-14">
          <div className="relative">
            {/* Echo layers - multiple strokes with increasing offset */}
            <span aria-hidden="true" className="text-stroke absolute left-10 top-10 font-display text-[17vw] font-bold uppercase leading-[0.85] tracking-[0.08em] md:text-[11vw]" style={{ opacity: 0.15 }}>
              Me
            </span>
            <span aria-hidden="true" className="text-stroke absolute left-7 top-7 font-display text-[17vw] font-bold uppercase leading-[0.85] tracking-[0.08em] md:text-[11vw]" style={{ opacity: 0.25 }}>
              Me
            </span>
            <span aria-hidden="true" className="text-stroke absolute left-4 top-4 font-display text-[17vw] font-bold uppercase leading-[0.85] tracking-[0.08em] md:text-[11vw]" style={{ opacity: 0.35 }}>
              Me
            </span>
            <span className="relative block font-display text-[17vw] font-bold uppercase leading-[0.85] tracking-[0.08em] text-[#F5F5F7] md:text-[11vw]">
              <motion.span
                className="block"
                initial={{ y: '115%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.1, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              >
                Me
              </motion.span>
            </span>
          </div>
        </div>
      </div>

      {/* Annotations - matching Hero style, offset below the fixed navbar */}
      <div className="absolute left-6 top-20 md:left-10 md:top-24 z-20">
        <motion.span
          className="font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          Portfolio / V.{new Date().getFullYear()}
        </motion.span>
      </div>
      <div className="absolute right-6 top-20 hidden text-right sm:block md:right-10 md:top-24 z-20">
        <motion.span
          className="font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.85 }}
        >
          49.2748°N — 122.7987°W
        </motion.span>
      </div>
      <div className="absolute bottom-8 left-6 flex items-center gap-2 md:left-10 z-20">
        <motion.div
          className="animate-blink inline-block h-1.5 w-1.5 rounded-full bg-[#2A9D8F]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
        />
        <motion.span
          className="font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
        >
          About Me
        </motion.span>
      </div>
      <div className="absolute bottom-8 right-6 md:right-10 z-20">
        <motion.span
          className="font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          Scroll to explore ↓
        </motion.span>
      </div>

      {/* Cross marks - matching Hero */}
      <div className="absolute left-6 top-1/2 md:left-10 z-20" style={{ opacity: 0.3 }}>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>+</motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.15 }}>+</motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>+</motion.div>
      </div>
      <div className="absolute right-6 top-1/2 text-right md:right-10 z-20" style={{ opacity: 0.3 }}>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.25 }}>+</motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}>+</motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.35 }}>+</motion.div>
      </div>

      {/* Sparkles */}
      <motion.div className="absolute left-[46%] top-[10%] z-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}>
        ✦
      </motion.div>
      <motion.div className="absolute bottom-[38%] right-[8%] z-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>
        ✦
      </motion.div>
      </div>

      {/* ---------- 01 - Profile ---------- */}
      <div className="relative z-10 border-t border-[#27272A] bg-[#080808]/60">
        <div className="mx-auto max-w-[1000px] px-6 py-14 md:px-10 md:py-20">
          <motion.p
            data-testid="about-profile-callout"
            className="font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-500"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            01 — Profile
          </motion.p>
          <motion.h2
            className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight sm:text-4xl lg:text-5xl"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Computer Science Student{' '}
            <span className="font-serif normal-case italic text-neutral-400">@ UBC</span>
          </motion.h2>
          {/* Divider line */}
          <motion.div
            className="mt-8 h-px w-16 bg-neutral-700"
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
          <motion.p
            className="mt-10 max-w-[68ch] text-base leading-relaxed text-neutral-400 md:text-lg"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.25 }}
          >
            I&apos;m a Computer Science student at the{' '}
            <span className="text-neutral-200">University of British Columbia</span>, currently
            seeking an internship for winter or summer 2027. I don&apos;t build projects solely for
            the purpose of learning. While learning is important, the bigger reason is that I want
            to create tools that are actually useful, for myself or for others. I&apos;m currently
            using a MacBook M5 Pro, which I bought after saving up from my summer job as a tutor!
          </motion.p>

          {/* Profile photo */}
          <motion.figure
            className="mt-10 max-w-[68ch]"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.35 }}
          >
            <div className="flex items-start gap-8">
              {/* Siblings photo - left column */}
              <div className="flex-shrink-0 w-[180px] -ml-4" aria-hidden="true">
                <img
                  src={`${import.meta.env.BASE_URL}Me%20and%20Siblings.png`}
                  alt="Me and my two younger sisters, Emma and Erin"
                  className="w-full h-auto rounded-lg border border-[#27272A]"
                />
              </div>

              {/* Right column: text box + Yunnan image stacked */}
              <div className="flex-1 min-w-0 flex flex-col">
                {/* Text box - aligns with paragraph above */}
                <figcaption className="border-l border-[#27272A] pl-6 py-2 bg-[#121212]/50 rounded-r-lg">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-1">
                    Me & Siblings
                  </p>
                  <p className="text-sm leading-relaxed text-neutral-400">
                    Me and my two younger sisters, Emma and Erin. We took this photo on our family trip to China.
                  </p>
                </figcaption>

                {/* Yunnan Sunset - beneath text box, 32px gap (matches horizontal gap) */}
                <div className="mt-8" aria-hidden="true">
                  <img
                    src={`${import.meta.env.BASE_URL}Yunnan%20Sunset.jpg`}
                    alt="Yunnan sunset"
                    className="w-full h-[200px] object-cover rounded-lg border border-[#27272A]"
                  />
                </div>
              </div>
            </div>
          </motion.figure>

        </div>
      </div>

      {/* ---------- 03 - Beyond Code ---------- */}
      <div className="relative z-10 border-t border-[#27272A] bg-[#080808]/60">
        <div className="mx-auto max-w-[1000px] px-6 py-16 md:px-10 md:py-24">
          <motion.p
            className="font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-500"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            03 — Beyond Code
          </motion.p>
          <motion.h2
            className="mt-4 font-display text-4xl font-extrabold uppercase tracking-tight sm:text-5xl lg:text-6xl"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Beyond <span className="font-serif normal-case italic text-neutral-400">code</span>
          </motion.h2>
          {/* Divider line */}
          <motion.div
            className="mt-8 h-px w-16 bg-neutral-700"
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />

          <div className="mt-16 md:mt-24">
            {BEYOND_CODE.map((entry, i) => (
              <motion.article
                key={entry.number}
                data-testid={`beyond-code-${entry.number}`}
                className="grid gap-4 border-t border-[#27272A] py-8 last:border-b md:grid-cols-[auto_minmax(0,1fr)_260px] md:items-start md:gap-10 md:px-4"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
              >
                <span className="font-mono text-sm text-neutral-600">/{entry.number}</span>
                <div>
                  <h3 className="font-display text-xl font-bold uppercase tracking-tight md:text-3xl">
                    {entry.title}
                  </h3>
                  <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-neutral-400">
                    {entry.body}
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <GalleryMedia
                    item={entry.gallery[0]}
                    onOpen={() =>
                      setActiveMedia({
                        items: entry.gallery,
                        index: 0,
                        number: entry.number,
                        title: entry.title,
                      })
                    }
                  />
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                    {entry.meta}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="border-t border-[#27272A]">
          <div className="mx-auto flex max-w-[1000px] flex-col items-start justify-between gap-4 px-6 py-8 md:flex-row md:items-center md:px-10">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-500">
              End of about
            </span>
            {onClose && (
              <button
                data-testid="about-footer-return"
                onClick={onClose}
                className="border border-neutral-700 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-neutral-200 transition-colors hover:border-white hover:bg-white hover:text-black"
              >
                Return to Home
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ---------- Gallery lightbox ---------- */}
      <AnimatePresence>
        {activeMedia && (
          <MediaLightbox
            entryNumber={activeMedia.number}
            entryTitle={activeMedia.title}
            items={activeMedia.items}
            initialIndex={activeMedia.index}
            onClose={() => setActiveMedia(null)}
          />
        )}
      </AnimatePresence>
    </motion.section>
  );
}

// Blueprint grid background - copied from Hero
function BlueprintGrid() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const animationRef = React.useRef<number>();
  const mouseRef = React.useRef({ x: 0, y: 0 });
  const timeRef = React.useRef(0);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouseMove);

    const gridSize = 40;
    const dotRadius = 1.2;

    const draw = (timestamp: number) => {
      timeRef.current = timestamp * 0.001;
      if (!ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(245, 245, 247, 0.04)';

      const offsetX = Math.sin(timeRef.current * 0.15) * 8 + (mouseRef.current.x - canvas.width / 2) * 0.008;
      const offsetY = Math.cos(timeRef.current * 0.12) * 6 + (mouseRef.current.y - canvas.height / 2) * 0.008;

      const cols = Math.ceil(canvas.width / gridSize) + 2;
      const rows = Math.ceil(canvas.height / gridSize) + 2;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * gridSize + offsetX;
          const y = j * gridSize + offsetY;

          const pulse = Math.sin(timeRef.current * 2 + i * 0.5 + j * 0.3) * 0.3 + 0.7;
          ctx.globalAlpha = 0.04 * pulse;

          ctx.beginPath();
          ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
          ctx.fill();

          if (i < cols - 1) {
            ctx.globalAlpha = 0.015;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + gridSize, y);
            ctx.strokeStyle = 'rgba(245, 245, 247, 0.02)';
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
          if (j < rows - 1) {
            ctx.globalAlpha = 0.015;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x, y + gridSize);
            ctx.strokeStyle = 'rgba(245, 245, 247, 0.02)';
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    animationRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationRef.current!);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{ opacity: 0.6 }}
      aria-hidden="true"
    />
  );
}