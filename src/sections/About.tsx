import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Github, Linkedin, ChevronDown } from "lucide-react";
import { MagneticButton } from "../components/MagneticButton";
import {
  ScribbleUnderline,
  DoodleStar,
  SparkleBurst,
  HalftoneDots,
  TapeStrip,
  Squiggle,
  DashedArrow,
} from "../components/Doodles";
import { GITHUB_PROFILE } from "../data/github";

const STATS = [
  { value: `${GITHUB_PROFILE.publicReposCount}`, label: "GitHub repositories" },
  { value: `${GITHUB_PROFILE.liveDeploymentsCount}`, label: "Live web apps" },
  { value: "7.88", label: "CGPA (B.E. CSE)" },
  { value: "1st", label: "AI Hackathon place" },
];

const MORE_INFO = [
  "B.E. in Computer Science and Engineering (2023 – 2027) at Poojya Doddappa Appa College of Engineering, Kalaburagi, with a CGPA of 7.88. Pre-University (PCMB) at Shaheen Group of Institutions, Bidar: 86.6%.",
  "My GitHub portfolio spans full-stack SaaS & PWA apps (ShopKhata), 8 browser-run Solidity DApps, Solana & Rust supply-chain tracking (PharmaTrace), Generative AI apps (SnackScan, Leaf Disease Detection, JARVIS), and interactive DSA visualizers.",
  "I also build and maintain the website for SAA Aquatic World, my family's aquarium and pet-supply business.",
];

export function About() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="relative overflow-x-hidden px-6 py-20 md:px-12">
      <HalftoneDots className="pointer-events-none absolute left-2 top-6 h-24 w-40 text-(--color-violet) opacity-25 md:left-10" />
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex justify-center"
        >
          <div className="relative w-full max-w-sm rounded-[2rem] border-2 border-dashed border-(--color-ink)/15 bg-(--color-canvas-raised) p-7 shadow-[8px_10px_0_0_oklch(0.10_0.03_290)] -rotate-2">
            <TapeStrip color="var(--color-coral)" className="absolute -top-3 left-10 z-10" />
            <SparkleBurst className="pointer-events-none absolute -right-4 -top-4 h-9 w-9 text-(--color-accent)" />
            <DoodleStar className="pointer-events-none absolute -bottom-3 -left-3 h-6 w-6 text-(--color-gold)" />

            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-(--color-accent) text-(--color-canvas)">
                <Github size={24} />
              </span>
              <div>
                <p className="font-display text-lg font-extrabold">@{GITHUB_PROFILE.username}</p>
                <p className="text-xs text-(--color-ink)/65">Open-Source Developer Profile</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-(--color-canvas) p-3.5">
                <p className="font-display text-2xl font-extrabold text-(--color-accent)">
                  {GITHUB_PROFILE.publicReposCount}
                </p>
                <p className="text-xs text-(--color-ink)/70">Public Repos</p>
              </div>
              <div className="rounded-2xl bg-(--color-canvas) p-3.5">
                <p className="font-display text-2xl font-extrabold text-(--color-cyan)">
                  {GITHUB_PROFILE.liveDeploymentsCount}
                </p>
                <p className="text-xs text-(--color-ink)/70">Live Deployments</p>
              </div>
              <div className="rounded-2xl bg-(--color-canvas) p-3.5">
                <p className="font-display text-2xl font-extrabold text-(--color-coral)">
                  {GITHUB_PROFILE.languagesCount}+
                </p>
                <p className="text-xs text-(--color-ink)/70">Repo Languages</p>
              </div>
              <div className="rounded-2xl bg-(--color-canvas) p-3.5">
                <p className="font-display text-2xl font-extrabold text-(--color-gold)">8</p>
                <p className="text-xs text-(--color-ink)/70">Solidity DApps</p>
              </div>
            </div>

            <a
              href={GITHUB_PROFILE.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="grow"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full border border-(--color-ink)/20 bg-(--color-canvas) py-2.5 font-display text-xs font-extrabold text-(--color-ink) transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
            >
              Visit GitHub Profile <ArrowUpRight size={14} />
            </a>

            <Squiggle className="pointer-events-none absolute left-1/2 -bottom-8 h-4 w-24 -translate-x-1/2 text-(--color-ink)/20" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-display text-sm font-extrabold uppercase tracking-widest text-(--color-accent)">
            &#9673; About Me
          </p>
          <h2 className="relative mt-2 inline-block font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            Hi, I&rsquo;m Areeb &mdash; I build things that solve real problems.
            <ScribbleUnderline className="absolute -bottom-2 left-0 h-3 w-full text-(--color-violet)" />
          </h2>
          <p className="mt-5 max-w-lg text-(--color-ink)/80">
            I&rsquo;m a final-year Computer Science undergraduate who loves solving real-world problems with technology &mdash; from full-stack web apps and relational databases to Generative AI and blockchain applications. Based in Kalaburagi, Karnataka.
          </p>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-4 max-w-lg space-y-3 border-l-2 border-dashed border-(--color-accent)/40 pl-4 text-(--color-ink)/75">
                  {MORE_INFO.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-8 flex flex-wrap gap-6">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl font-extrabold text-(--color-accent)">{s.value}</p>
                <p className="text-sm text-(--color-ink)/70">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="relative mt-9 flex flex-wrap items-center gap-4">
            <DashedArrow className="pointer-events-none absolute -top-9 left-6 hidden h-8 w-16 -rotate-[100deg] text-(--color-ink)/30 sm:block" />
            <MagneticButton
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="flex items-center gap-2 rounded-full bg-(--color-accent) px-7 py-4 font-display text-sm font-extrabold text-(--color-canvas) shadow-[4px_6px_0_0_oklch(0.16_0.04_290)] transition-transform hover:-translate-y-0.5"
            >
              {expanded ? "Show Less" : "More About Me"}
              <ChevronDown
                size={16}
                className={`transition-transform ${expanded ? "rotate-180" : ""}`}
              />
            </MagneticButton>
            <div className="flex items-center gap-3">
              <a
                href={GITHUB_PROFILE.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="grow"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-(--color-ink)/15 transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
              >
                <Github size={18} />
              </a>
              <a
                href="https://linkedin.com/in/syed-areeb-4ab400333"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="grow"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-(--color-ink)/15 transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
