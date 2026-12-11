import { motion } from "motion/react";
import { Trophy, Award } from "lucide-react";
import { DoodleStar, HalftoneDots, TapeStrip, SparkleBurst } from "../components/Doodles";

const ITEMS = [
  { title: "Hackathon Winner — 1st Place, AI", meta: "Techgyan Hackathon with E-Cell, IIT Hyderabad · Apr 2025", win: true },
  { title: "Workshop: AI & Generative AI", meta: "Techgyan Technologies x E-Cell, IIT Hyderabad · Apr 2025" },
  { title: "C++ Essentials 1", meta: "Cisco Networking Academy & OpenEDG C++ Institute · Oct 2024" },
  { title: "HTML and CSS — IT Specialist", meta: "Certiport / CertNexus / Pearson VUE · Apr 2024" },
  { title: "NPTEL: Air Pollution and Control", meta: "IIT Roorkee · Elite (65%) · Jan–Apr 2026" },
  { title: "NPTEL: Social Networks", meta: "IIT Madras · Elite (66%) · Jan–Apr 2026" },
];

export function Achievements() {
  return (
    <section id="achievements" className="relative overflow-hidden px-6 py-20 md:px-12">
      <HalftoneDots className="pointer-events-none absolute right-2 top-6 h-24 w-40 text-(--color-violet) opacity-30 md:right-10" />
      <DoodleStar className="pointer-events-none absolute left-[4%] top-10 h-5 w-5 text-(--color-gold) opacity-70" />
      <div className="mx-auto max-w-6xl">
        <p className="font-display text-sm font-extrabold uppercase tracking-widest text-(--color-accent)">&#9673; Achievements</p>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
          Awards, workshops &amp; certifications
        </h2>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {ITEMS.map((it, i) => (
            <motion.div
              key={it.title}
              whileHover={{ rotate: 0, y: -4, scale: 1.015 }}
              transition={{ type: "spring", stiffness: 280, damping: 18 }}
              className={`relative rounded-3xl border-2 border-dashed border-(--color-ink)/15 bg-(--color-canvas-raised)/95 p-6 shadow-[6px_8px_0_0_oklch(0.10_0.03_290)] transition-colors hover:border-(--color-ink)/35 ${i % 2 ? "rotate-1" : "-rotate-1"}`}
            >
              {it.win && <TapeStrip color="var(--color-gold)" className="absolute -top-3 left-8 z-10" />}
              {it.win && <SparkleBurst className="pointer-events-none absolute -right-3 -top-3 h-8 w-8 text-(--color-gold)" />}
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-(--color-accent)">
                  {it.win ? <Trophy size={20} className="text-(--color-canvas)" /> : <Award size={20} className="text-(--color-canvas)" />}
                </span>
                <div>
                  <h3 className="font-display text-lg font-extrabold">{it.title}</h3>
                  <p className="mt-1 text-sm text-(--color-ink)/70">{it.meta}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
