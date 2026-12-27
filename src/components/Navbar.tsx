import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

interface NavLink {
  label: string;
  id: string;
  testid: string;
}

interface NavbarProps {
  isAboutOpen: boolean;
  onToggleAbout: (open: boolean) => void;
}

const LINKS: NavLink[] = [
  { label: 'Home', id: '#hero', testid: 'nav-link-home' },
  { label: 'Skills', id: '#about', testid: 'nav-link-skills' },
  { label: 'Experience', id: '#experience', testid: 'nav-link-experience' },
  { label: 'Projects', id: '#projects', testid: 'nav-link-projects' },
];

export const scrollToSection = (id: string) => {
  if ((window as any).__lenis) {
    (window as any).__lenis.scrollTo(id, { duration: 1.4 });
  } else {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  }
};

export default function Navbar({ isAboutOpen, onToggleAbout }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleScroll = useCallback((id: string) => {
    scrollToSection(id);
  }, []);

  // Close the mobile menu whenever the view changes (e.g. desktop About toggle)
  useEffect(() => {
    setMenuOpen(false);
  }, [isAboutOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#27272A]/60 bg-[#080808]/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-4 md:px-10">
        <button
          data-testid="nav-brand"
          onClick={() => handleScroll('#hero')}
          aria-label="Devon Yuan — home"
          className="flex items-center rounded-full transition-opacity hover:opacity-80"
        >
          <img
            src={`${import.meta.env.BASE_URL}favicon-192.png`}
            alt=""
            className="h-8 w-8 rounded-full object-cover ring-1 ring-white/15"
          />
        </button>
        <div className="hidden items-center gap-6 lg:flex lg:gap-10">
          {!isAboutOpen ? (
            <>
              {LINKS.map((link) => (
                <button
                  key={link.id}
                  data-testid={link.testid}
                  onClick={() => handleScroll(link.id)}
                  className="group relative font-mono text-[11px] uppercase tracking-[0.25em] text-neutral-400 transition-colors hover:text-white"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-white transition-[width] duration-300 group-hover:w-full" />
                </button>
              ))}
              <button
                data-testid="nav-cta-connect"
                onClick={() => handleScroll('#footer')}
                className="hidden border border-neutral-700 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-neutral-200 transition-colors hover:border-white hover:bg-white hover:text-black md:block"
              >
                Connect
              </button>
              <button
                data-testid="nav-cta-about"
                onClick={() => onToggleAbout(true)}
                className="hidden border border-neutral-700 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-neutral-200 transition-colors hover:border-white hover:bg-white hover:text-black md:block"
              >
                ABOUT
              </button>
            </>
          ) : (
            <button
              data-testid="nav-cta-return"
              onClick={() => onToggleAbout(false)}
              className="hidden border border-neutral-700 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-neutral-200 transition-colors hover:border-white hover:bg-white hover:text-black md:block"
            >
              Return to Home
            </button>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          data-testid="nav-mobile-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="flex h-9 w-9 items-center justify-center border border-neutral-700 text-neutral-200 transition-colors hover:bg-white hover:text-black lg:hidden"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Mobile navigation panel */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav"
            data-testid="nav-mobile-menu"
            className="overflow-hidden border-t border-[#27272A]/60 bg-[#080808]/95 backdrop-blur-md lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex flex-col px-6 py-2">
              {!isAboutOpen &&
                LINKS.map((link) => (
                  <button
                    key={link.id}
                    data-testid={`${link.testid}-mobile`}
                    onClick={() => {
                      handleScroll(link.id);
                      setMenuOpen(false);
                    }}
                    className="border-b border-[#27272A]/60 py-3 text-left font-mono text-[11px] uppercase tracking-[0.25em] text-neutral-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </button>
                ))}

              {!isAboutOpen ? (
                <>
                  <button
                    data-testid="nav-mobile-connect"
                    onClick={() => {
                      handleScroll('#footer');
                      setMenuOpen(false);
                    }}
                    className="border-b border-[#27272A]/60 py-3 text-left font-mono text-[11px] uppercase tracking-[0.25em] text-neutral-300 transition-colors hover:text-white"
                  >
                    Connect
                  </button>
                  <button
                    data-testid="nav-mobile-about"
                    onClick={() => {
                      setMenuOpen(false);
                      onToggleAbout(true);
                    }}
                    className="py-3 text-left font-mono text-[11px] uppercase tracking-[0.25em] text-[#F5F5F7] transition-colors hover:text-white"
                  >
                    About
                  </button>
                </>
              ) : (
                <button
                  data-testid="nav-mobile-return"
                  onClick={() => {
                    setMenuOpen(false);
                    onToggleAbout(false);
                  }}
                  className="py-3 text-left font-mono text-[11px] uppercase tracking-[0.25em] text-[#F5F5F7] transition-colors hover:text-white"
                >
                  Return to Home
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}