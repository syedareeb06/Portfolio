import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ExternalLink, Github, GitFork, Search, X } from "lucide-react";
import {
  ScribbleUnderline,
  TapeStrip,
  DoodleStar,
  SparkleBurst,
  HalftoneDots,
  ComicBurst,
} from "../components/Doodles";
import {
  GITHUB_PROFILE,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "../data/github";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack & Web",
  "Blockchain & Web3",
  "AI & ML",
  "DSA & Algorithms",
];

function ProjectCard({
  p,
  i,
  onOpen,
}: {
  p: ProjectItem;
  i: number;
  onOpen: (p: ProjectItem, trigger: HTMLElement | null) => void;
}) {
  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ rotate: 0, y: -6, scale: 1.015 }}
      onPointerMove={handleMove}
      className={`group relative flex flex-col justify-between overflow-visible rounded-3xl border-2 border-dashed border-(--color-ink)/15 bg-(--color-canvas-raised)/95 p-5 shadow-[6px_8px_0_0_oklch(0.10_0.03_290)] transition-colors hover:border-(--color-ink)/35 ${p.rotate}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), oklch(0.78 0.19 130 / 0.14), transparent 70%)",
        }}
      />
      <TapeStrip
        color={`var(${p.accent})`}
        className={`absolute -top-3 z-10 ${i % 2 === 0 ? "left-6 -rotate-[8deg]" : "right-6 rotate-[6deg]"}`}
      />
      {p.featured && i === 0 && (
        <ComicBurst
          color="var(--color-accent)"
          className="absolute -right-4 -top-4 z-10 h-12 w-12 rotate-6 text-[10px] font-display font-extrabold text-(--color-canvas)"
        >
          TOP
        </ComicBurst>
      )}

      <div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <span
            className="rounded-full px-3 py-1 text-xs font-bold text-(--color-canvas)"
            style={{ backgroundColor: `var(${p.accent})` }}
          >
            {p.tag}
          </span>
          {p.isFork && (
            <span className="inline-flex items-center gap-1 rounded-full border border-(--color-ink)/20 px-2.5 py-0.5 text-[11px] font-medium text-(--color-ink)/70">
              <GitFork size={11} />
              Fork
            </span>
          )}
        </div>

        <h3 className="mt-4 font-display text-xl font-extrabold tracking-tight text-(--color-ink)">
          {p.title}
        </h3>
        {p.repoName && (
          <p className="mt-0.5 truncate font-mono text-xs text-(--color-ink)/50">
            {GITHUB_PROFILE.username}/{p.repoName}
          </p>
        )}

        <p className="mt-3 text-sm leading-relaxed text-(--color-ink)/80">{p.summary}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.languages.map((lang) => (
            <span
              key={lang}
              className="rounded-lg border border-(--color-ink)/15 bg-(--color-canvas)/70 px-2 py-0.5 text-[11px] font-semibold text-(--color-ink)/85"
            >
              {lang}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-dashed border-(--color-ink)/15 pt-4">
        {p.repoUrl && (
          <a
            href={p.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="grow"
            className="inline-flex items-center gap-1.5 rounded-full border border-(--color-ink)/20 bg-(--color-canvas) px-3 py-1.5 text-xs font-bold text-(--color-ink) transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
          >
            <Github size={13} />
            Repo
          </a>
        )}
        {p.liveUrl && (
          <a
            href={p.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="grow"
            className="inline-flex items-center gap-1.5 rounded-full bg-(--color-accent) px-3 py-1.5 text-xs font-extrabold text-(--color-canvas) transition-transform hover:-translate-y-0.5"
          >
            <ExternalLink size={13} />
            Live Site
          </a>
        )}
        {p.extraUrl && (
          <a
            href={p.extraUrl.url}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="grow"
            className="inline-flex items-center gap-1 rounded-full border border-(--color-ink)/20 px-3 py-1.5 text-xs font-bold text-(--color-ink)/80 transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
          >
            {p.extraUrl.label}
            <ArrowUpRight size={12} />
          </a>
        )}
        <button
          type="button"
          data-cursor="grow"
          onClick={(e) => onOpen(p, e.currentTarget)}
          className="ml-auto inline-flex items-center gap-1 text-xs font-bold text-(--color-ink)/70 transition-colors hover:text-(--color-accent)"
        >
          Details <ArrowUpRight size={13} />
        </button>
      </div>

      <DoodleStar className="pointer-events-none absolute -right-2 -top-2 h-5 w-5 text-(--color-gold) opacity-0 transition-opacity group-hover:opacity-100" />
    </motion.article>
  );
}

export function Projects() {
  const [category, setCategory] = useState<ProjectCategory>("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const counts = useMemo(() => {
    const map: Record<ProjectCategory, number> = {
      All: PROJECTS.length,
      "Full-Stack & Web": 0,
      "Blockchain & Web3": 0,
      "AI & ML": 0,
      "DSA & Algorithms": 0,
    };
    for (const p of PROJECTS) {
      map[p.category] += 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        (p.repoName ?? "").toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tag.toLowerCase().includes(q) ||
        p.languages.some((l) => l.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  const handleOpen = (p: ProjectItem, trigger: HTMLElement | null) => {
    lastTriggerRef.current = trigger;
    setSelected(p);
  };

  const handleClose = () => {
    setSelected(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!selected) return;
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <section id="projects" className="relative overflow-hidden px-6 py-20 md:px-12">
      <HalftoneDots className="pointer-events-none absolute right-4 top-2 h-24 w-40 text-(--color-coral) opacity-25 md:right-14" />
      <SparkleBurst className="pointer-events-none absolute left-[3%] top-24 h-7 w-7 text-(--color-cyan) opacity-70" />

      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-display text-sm font-extrabold uppercase tracking-widest text-(--color-accent)">
              &#9673; Projects &amp; GitHub Repositories
            </p>
            <h2 className="relative mt-2 inline-block font-display text-3xl font-extrabold tracking-tight md:text-4xl">
              Everything I&rsquo;ve built ({PROJECTS.length})
              <ScribbleUnderline className="absolute -bottom-2 left-0 h-3 w-full text-(--color-coral)" />
            </h2>
          </div>

          <a
            href={GITHUB_PROFILE.url}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="grow"
            className="group relative inline-flex items-center gap-1.5 font-display text-sm font-extrabold text-(--color-ink)/85 transition-colors hover:text-(--color-accent)"
          >
            <Github size={16} />
            github.com/{GITHUB_PROFILE.username}
            <ArrowUpRight size={15} />
            <ScribbleUnderline className="absolute -bottom-2 left-0 h-2 w-[90%] text-(--color-accent) opacity-0 transition-opacity group-hover:opacity-100" />
          </a>
        </div>

        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-cursor="grow"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-4 py-2 font-display text-xs font-extrabold transition-all ${
                    active
                      ? "bg-(--color-accent) text-(--color-canvas) shadow-[3px_4px_0_0_oklch(0.10_0.03_290)]"
                      : "border border-(--color-ink)/20 bg-(--color-canvas-raised) text-(--color-ink)/80 hover:border-(--color-accent) hover:text-(--color-accent)"
                  }`}
                >
                  {cat} ({counts[cat]})
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              aria-hidden="true"
              size={15}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-(--color-ink)/45"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search repo, language, topic..."
              aria-label="Search projects and languages"
              className="w-full rounded-full border border-(--color-ink)/20 bg-(--color-canvas-raised) py-2 pl-9 pr-4 text-sm text-(--color-ink) placeholder:text-(--color-ink)/45 focus:border-(--color-accent) focus:outline-none"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-3xl border-2 border-dashed border-(--color-ink)/15 bg-(--color-canvas-raised) p-10 text-center">
            <p className="font-display text-lg font-bold">No matching repositories found.</p>
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setQuery("");
              }}
              className="mt-4 rounded-full bg-(--color-accent) px-5 py-2 font-display text-xs font-extrabold text-(--color-canvas)"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <ProjectCard key={p.id} p={p} i={i} onOpen={handleOpen} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
            onClick={handleClose}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border-2 border-dashed border-(--color-ink)/20 bg-(--color-canvas-raised) p-6 shadow-[8px_10px_0_0_oklch(0.10_0.03_290)] sm:p-8"
            >
              <TapeStrip color={`var(${selected.accent})`} className="absolute -top-3 left-8 z-10" />
              <SparkleBurst className="pointer-events-none absolute -right-3 -top-3 h-9 w-9 text-(--color-accent)" />
              <button
                ref={closeBtnRef}
                type="button"
                data-cursor="grow"
                onClick={handleClose}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-(--color-canvas) text-(--color-ink) transition-transform hover:scale-110"
              >
                <X size={16} />
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-block rounded-full px-3 py-1 text-xs font-bold text-(--color-canvas)"
                  style={{ backgroundColor: `var(${selected.accent})` }}
                >
                  {selected.tag}
                </span>
                <span className="rounded-full border border-(--color-ink)/20 px-3 py-1 text-xs font-semibold text-(--color-ink)/75">
                  {selected.category}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="relative mt-4 inline-block font-display text-2xl font-extrabold tracking-tight"
              >
                {selected.title}
                <ScribbleUnderline className="absolute -bottom-2 left-0 h-2 w-full text-(--color-accent)" />
              </h3>

              {selected.repoName && (
                <p className="mt-3 font-mono text-xs text-(--color-ink)/55">
                  {GITHUB_PROFILE.username}/{selected.repoName}
                </p>
              )}

              <p className="mt-4 leading-relaxed text-(--color-ink)/85">{selected.description}</p>

              <div className="mt-5">
                <p className="font-display text-xs font-bold uppercase tracking-wider text-(--color-ink)/60">
                  Languages used
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selected.languages.map((lang) => (
                    <span
                      key={lang}
                      className="rounded-xl border border-(--color-ink)/15 bg-(--color-canvas) px-3 py-1 text-xs font-bold text-(--color-ink)"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                {selected.repoUrl && (
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="grow"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-(--color-ink)/25 px-5 py-2.5 font-display text-xs font-extrabold text-(--color-ink) transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
                  >
                    <Github size={15} />
                    View GitHub Repo
                  </a>
                )}
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="grow"
                    className="inline-flex items-center gap-2 rounded-full bg-(--color-accent) px-5 py-2.5 font-display text-xs font-extrabold text-(--color-canvas) shadow-[3px_4px_0_0_oklch(0.10_0.03_290)] transition-transform hover:-translate-y-0.5"
                  >
                    <ExternalLink size={15} />
                    Open Live Website
                  </a>
                )}
                {selected.extraUrl && (
                  <a
                    href={selected.extraUrl.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="grow"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-(--color-ink)/20 px-5 py-2.5 font-display text-xs font-extrabold text-(--color-ink) transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
                  >
                    {selected.extraUrl.label}
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
