import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, Github } from "lucide-react";
import { DoodleStar, ScribbleUnderline } from "../components/Doodles";
import { scrollToSection } from "../lib/lenis";
import { GITHUB_PROFILE } from "../data/github";

const LINKS = [
  { label: "Home", id: "top" },
  { label: "Achievements", id: "achievements" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 transition-all duration-300 md:px-12 ${
          scrolled || menuOpen
            ? "border-b border-(--color-ink)/10 bg-(--color-canvas)/85 py-3.5 backdrop-blur-md"
            : "py-5"
        }`}
      >
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, "top")}
          data-cursor="grow"
          className="relative font-display text-xl font-extrabold tracking-tight"
        >
          AREEB<span className="text-(--color-accent)">.</span>
          <DoodleStar className="pointer-events-none absolute -right-4 -top-3 h-3.5 w-3.5 rotate-12 text-(--color-gold)" />
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleNavClick(e, link.id)}
              data-cursor="grow"
              className="group relative text-sm font-medium text-(--color-ink)/85 transition-colors hover:text-(--color-accent)"
            >
              {link.label}
              <ScribbleUnderline className="absolute -bottom-2 left-0 h-2 w-full text-(--color-accent) opacity-0 transition-opacity group-hover:opacity-100" />
            </a>
          ))}
          <a
            href={GITHUB_PROFILE.url}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="grow"
            className="inline-flex items-center gap-1.5 rounded-full border border-(--color-ink)/20 bg-(--color-canvas-raised) px-3.5 py-1.5 font-display text-xs font-bold text-(--color-ink) transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
          >
            <Github size={14} />
            GitHub
          </a>
        </nav>

        <button
          type="button"
          data-cursor="grow"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-dashed border-(--color-ink)/25 text-(--color-ink) transition-colors hover:border-(--color-accent) hover:text-(--color-accent) md:hidden"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[68px] z-30 border-b border-(--color-ink)/15 bg-(--color-canvas)/95 px-6 py-5 backdrop-blur-md md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
              {LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className="rounded-xl px-3 py-2 font-display text-base font-bold text-(--color-ink)/90 transition-colors hover:bg-(--color-canvas-raised) hover:text-(--color-accent)"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={GITHUB_PROFILE.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-(--color-accent) px-5 py-3 font-display text-sm font-extrabold text-(--color-canvas)"
              >
                <Github size={16} />
                github.com/{GITHUB_PROFILE.username}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
