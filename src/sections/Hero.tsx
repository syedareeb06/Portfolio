import { useState } from "react";
import { motion } from "motion/react";
import { Star, Sparkles, Trophy, ChevronDown } from "lucide-react";
import { MagneticButton } from "../components/MagneticButton";
import CrystalizedBall from "../components/reactbits/CrystalizedBall";
import {
  ScribbleUnderline,
  DashedArrow,
  DoodleStar,
  HalftoneDots,
  SparkleBurst,
  Squiggle,
  ComicBurst,
} from "../components/Doodles";
import { scrollToSection } from "../lib/lenis";
import { GITHUB_PROFILE } from "../data/github";

type OrbPreset = "aurora" | "nebula" | "plasma" | "solar";

const ORB_MODES: Array<{ id: OrbPreset; label: string; color: string }> = [
  { id: "aurora", label: "Lime", color: "#a3e635" },
  { id: "nebula", label: "Violet", color: "#9478FF" },
  { id: "plasma", label: "Plasma", color: "#F25BD0" },
  { id: "solar", label: "Gold", color: "#FFD36E" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
};

export function Hero() {
  const [orbMode, setOrbMode] = useState<(typeof ORB_MODES)[number]>(ORB_MODES[0]);

  return (
    <section id="top" className="relative overflow-hidden px-6 pt-32 pb-24 md:px-12 md:pt-40">
      <div className="pointer-events-none absolute -left-16 top-24 h-64 w-64 rounded-full bg-(--color-violet)/25 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-52 h-72 w-72 rounded-full bg-(--color-accent)/15 blur-3xl" />
      <HalftoneDots className="pointer-events-none absolute left-4 bottom-10 h-28 w-44 text-(--color-cyan) opacity-40 md:left-10" />
      <SparkleBurst className="pointer-events-none absolute right-[8%] top-16 h-8 w-8 text-(--color-gold) opacity-70 md:right-[28%]" />
      <DoodleStar className="pointer-events-none absolute left-[6%] top-1/2 h-5 w-5 text-(--color-coral) opacity-70" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-2"
      >
        <div>
          <motion.div
            variants={item}
            className="relative mb-4 inline-flex items-center gap-2 rounded-full bg-(--color-canvas-raised) px-4 py-1.5 text-sm font-medium text-(--color-ink)/80"
          >
            <Sparkles size={14} className="text-(--color-accent)" />
            Hey, I&rsquo;m
            <Squiggle className="pointer-events-none absolute -bottom-4 left-2 h-3 w-16 text-(--color-ink)/25" />
          </motion.div>

          <motion.h1
            variants={item}
            className="relative font-display text-6xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl"
          >
            AREEB
            <ScribbleUnderline className="absolute -bottom-3 left-0 h-4 w-48 text-(--color-accent) sm:w-56 md:w-64" />
          </motion.h1>

          <motion.p variants={item} className="mt-8 max-w-md text-lg font-medium text-(--color-ink)/85">
            Full-Stack Dev&nbsp;&middot;&nbsp;Generative AI&nbsp;&middot;&nbsp;Web3
          </motion.p>
          <motion.p variants={item} className="mt-2 max-w-md text-sm text-(--color-ink)/65">
            {GITHUB_PROFILE.publicReposCount} public GitHub repositories &middot; {GITHUB_PROFILE.liveDeploymentsCount} live web apps &middot; {GITHUB_PROFILE.languagesCount}+ languages
          </motion.p>

          <motion.div variants={item} className="relative mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton
              onClick={() => scrollToSection("achievements")}
              className="flex items-center gap-2 rounded-full bg-(--color-accent) px-7 py-4 font-display text-sm font-extrabold text-(--color-canvas) shadow-[4px_6px_0_0_oklch(0.16_0.04_290)] transition-transform hover:-translate-y-0.5"
            >
              <Trophy size={16} />
              Achievements
            </MagneticButton>
            <MagneticButton
              onClick={() => scrollToSection("projects")}
              className="rounded-full border-2 border-(--color-ink)/25 px-7 py-4 font-display text-sm font-extrabold text-(--color-ink) transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
            >
              View All Projects
            </MagneticButton>
            <DashedArrow className="pointer-events-none absolute -right-16 top-1/2 hidden h-10 w-20 -translate-y-1/2 rotate-6 text-(--color-ink)/40 lg:block" />
          </motion.div>
        </div>

        <motion.div variants={item} className="relative flex flex-col items-center md:items-end">
          <div className="relative flex aspect-square w-full max-w-[430px] items-center justify-center">
            <div className="pointer-events-none absolute inset-0">
              <CrystalizedBall
                preset={orbMode.id}
                color={orbMode.color}
                size={0.92}
                strands={6}
                crackle={0.85}
                flares={0.7}
                glow={1.0}
                sparks={0.75}
                particleCount={14000}
                hoverStrength={0.9}
                interactive
              />
            </div>

            <HalftoneDots className="pointer-events-none absolute -right-2 bottom-4 h-24 w-40 text-(--color-gold) opacity-35" />

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none relative z-10 w-[78%] max-w-xs"
            >
              <img
                src="./img/hero-character-cutout.png"
                alt="Illustrated cartoon portrait of Areeb holding a laptop"
                className="relative z-10 w-full drop-shadow-[0_20px_35px_rgba(0,0,0,0.6)]"
              />
              <motion.div
                animate={{ rotate: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-2 right-0 z-20 rounded-2xl bg-(--color-cyan) px-3.5 py-2 font-display text-xs font-extrabold text-(--color-canvas) shadow-[3px_4px_0_0_oklch(0.16_0.04_290)]"
              >
                Let&rsquo;s build<br />something useful!
              </motion.div>
              <Star aria-hidden="true" className="absolute -left-5 top-10 z-20 text-(--color-gold)" size={26} fill="currentColor" />
              <Sparkles aria-hidden="true" className="absolute bottom-6 -right-2 z-20 text-(--color-accent)" size={22} />
              <ComicBurst
                color="var(--color-coral)"
                className="absolute -left-6 bottom-14 z-20 hidden h-14 w-14 rotate-[-8deg] text-[10px] font-display font-extrabold text-(--color-canvas) sm:flex"
              >
                AI
              </ComicBurst>
            </motion.div>
          </div>

          <div className="relative z-20 -mt-2 flex items-center gap-2 rounded-full border border-(--color-ink)/15 bg-(--color-canvas-raised)/90 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="text-[11px] font-bold text-(--color-ink)/65">Orb FX (click &amp; swirl):</span>
            {ORB_MODES.map((m) => {
              const active = orbMode.id === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  data-cursor="grow"
                  aria-label={`Switch crystal orb theme to ${m.label}`}
                  onClick={() => setOrbMode(m)}
                  className={`h-4 w-4 rounded-full transition-transform ${
                    active ? "scale-125 ring-2 ring-white/80 ring-offset-2 ring-offset-(--color-canvas-raised)" : "opacity-75 hover:opacity-100"
                  }`}
                  style={{ backgroundColor: m.color }}
                />
              );
            })}
          </div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#achievements"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection("achievements");
        }}
        data-cursor="grow"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-(--color-ink)/55 transition-colors hover:text-(--color-accent) md:flex"
        aria-label="Scroll to achievements"
      >
        <span className="font-display text-xs font-bold uppercase tracking-widest">Scroll</span>
        <ChevronDown size={18} />
      </motion.a>
    </section>
  );
}
