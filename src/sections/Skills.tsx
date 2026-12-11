import { motion } from "motion/react";
import { Code2, Cpu, Layers, Terminal } from "lucide-react";
import { ScribbleUnderline, DoodleStar, DashedArrow, HalftoneDots, SparkleBurst } from "../components/Doodles";
import { FRAMEWORKS_AND_TOOLS, GITHUB_LANGUAGES } from "../data/github";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } };
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
};

function langIcon(name: string) {
  if (["Shell", "Batchfile", "Nix", "Inno Setup"].includes(name)) return Terminal;
  if (["8086 Assembly", "C", "C++", "Rust"].includes(name)) return Cpu;
  return Code2;
}

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden px-6 py-20 md:px-12">
      <HalftoneDots className="pointer-events-none absolute right-2 bottom-4 h-24 w-40 text-(--color-accent) opacity-25 md:right-12" />
      <DoodleStar className="pointer-events-none absolute left-[5%] top-4 h-5 w-5 text-(--color-cyan) opacity-70" />
      <SparkleBurst className="pointer-events-none absolute right-[6%] top-10 h-6 w-6 text-(--color-coral) opacity-70" />
      <DoodleStar className="pointer-events-none absolute left-[12%] bottom-6 h-4 w-4 rotate-12 text-(--color-violet) opacity-60" />

      <div className="mx-auto max-w-6xl">
        <p className="font-display text-sm font-extrabold uppercase tracking-widest text-(--color-accent)">
          &#9673; Languages &amp; Tech Stack
        </p>
        <h2 className="relative mt-2 inline-block font-display text-3xl font-extrabold tracking-tight md:text-4xl">
          Every language &amp; tool I build with
          <ScribbleUnderline className="absolute -bottom-2 left-0 h-3 w-full text-(--color-accent)" />
        </h2>
        <DashedArrow className="pointer-events-none mt-1 hidden h-8 w-16 text-(--color-ink)/30 sm:block" />

        <div className="mt-10">
          <p className="font-display text-xs font-extrabold uppercase tracking-widest text-(--color-ink)/65">
            Programming, Markup &amp; Scripting Languages (GitHub Repos + Core)
          </p>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-4 flex flex-wrap gap-3.5"
          >
            {GITHUB_LANGUAGES.map(({ name, source, accent, tilt }) => {
              const Icon = langIcon(name);
              return (
                <motion.div
                  key={name}
                  variants={item}
                  whileHover={{ rotate: 0, scale: 1.05, y: -3 }}
                  transition={{ type: "spring", stiffness: 300, damping: 16 }}
                  className={`group relative flex items-center gap-3 rounded-2xl border-2 border-dashed border-(--color-ink)/15 bg-(--color-canvas-raised) px-4 py-3 shadow-[4px_5px_0_0_oklch(0.10_0.03_290)] ${tilt}`}
                >
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full"
                    style={{ backgroundColor: `var(${accent})` }}
                  >
                    <Icon size={16} className="text-(--color-canvas)" />
                  </span>
                  <div>
                    <span className="font-display text-sm font-extrabold">{name}</span>
                    <span className="ml-2 rounded-full bg-(--color-canvas) px-2 py-0.5 text-[10px] font-bold text-(--color-ink)/65">
                      {source}
                    </span>
                  </div>
                  <DoodleStar className="pointer-events-none absolute -right-2 -top-2 h-4 w-4 rotate-6 text-(--color-gold) opacity-0 transition-opacity group-hover:opacity-100" />
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        <div className="mt-12">
          <p className="font-display text-xs font-extrabold uppercase tracking-widest text-(--color-ink)/65">
            Frameworks, Databases, AI &amp; Web3 Stack
          </p>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-4 flex flex-wrap gap-3.5"
          >
            {FRAMEWORKS_AND_TOOLS.map(({ name, accent, tilt }) => (
              <motion.div
                key={name}
                variants={item}
                whileHover={{ rotate: 0, scale: 1.05, y: -3 }}
                transition={{ type: "spring", stiffness: 300, damping: 16 }}
                className={`group relative flex items-center gap-3 rounded-2xl border-2 border-dashed border-(--color-ink)/15 bg-(--color-canvas-raised) px-4 py-3 shadow-[4px_5px_0_0_oklch(0.10_0.03_290)] ${tilt}`}
              >
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full"
                  style={{ backgroundColor: `var(${accent})` }}
                >
                  <Layers size={16} className="text-(--color-canvas)" />
                </span>
                <span className="font-display text-sm font-extrabold">{name}</span>
                <DoodleStar className="pointer-events-none absolute -right-2 -top-2 h-4 w-4 rotate-6 text-(--color-gold) opacity-0 transition-opacity group-hover:opacity-100" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
