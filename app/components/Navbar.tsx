"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const handleScrollToAppointment = () => {
    const section = document.getElementById("randevu");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const sectionIds = ["hizmetler", "fiyatlar", "galeri", "randevu"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        threshold: 0.4,
      },
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const defaultTitle = "Oralistra | Modern Diş Kliniği";
    const titles: Record<string, string> = {
      hizmetler: "Oralistra | Hizmetler",
      fiyatlar: "Oralistra | Fiyatlar",
      galeri: "Oralistra | Galeri",
      randevu: "Oralistra | Randevu Al",
    };

    if (typeof document === "undefined") {
      return;
    }

    if (!activeSection) {
      document.title = defaultTitle;
      return;
    }

    document.title = titles[activeSection] ?? defaultTitle;
  }, [activeSection]);

  return (
    <header className='sticky top-0 z-30 border-b border-[var(--border)] bg-[#080C14]/80 backdrop-blur'>
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Syne:wght@400;600;700;800&display=swap");
        :root {
          --bg-primary: #080c14;
          --bg-secondary: #0d1421;
          --bg-card: #111827;
          --border: #1e293b;
          --text-primary: #f1f5f9;
          --text-secondary: #94a3b8;
          --neon-blue: #00d4ff;
          --neon-glow: rgba(0, 212, 255, 0.15);
          --accent-blue: #0ea5e9;
          --white: #ffffff;
        }
        html {
          scroll-behavior: smooth;
          font-family:
            "Space Grotesk",
            system-ui,
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            sans-serif;
          background-color: var(--bg-primary);
          color: var(--text-primary);
        }
        body {
          background-color: var(--bg-primary);
          color: var(--text-primary);
        }
        .font-heading {
          font-family:
            "Syne",
            system-ui,
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            sans-serif;
        }
        input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(1) brightness(2);
          cursor: pointer;
          opacity: 0.7;
        }
        input[type="date"]::-webkit-calendar-picker-indicator:hover {
          opacity: 1;
        }
        input[type="time"]::-webkit-calendar-picker-indicator {
          filter: invert(1) brightness(2);
          cursor: pointer;
          opacity: 0.7;
        }
        input[type="time"]::-webkit-calendar-picker-indicator:hover {
          opacity: 1;
        }
        input[type="date"],
        input[type="time"] {
          color-scheme: dark;
        }
        select option {
          background-color: #0d1421;
          color: #f1f5f9;
        }
      `}</style>
      <nav className='mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:py-4'>
        <div className='flex items-center gap-2'>
          <span className='font-heading text-lg font-semibold tracking-[0.25em] text-[var(--neon-blue)] md:text-xl'>
            ORALISTRA
          </span>
        </div>
        <div className='hidden items-center gap-6 text-sm font-medium text-[var(--text-secondary)] md:flex'>
          <a
            href='#hizmetler'
            className='transition-colors duration-200 hover:text-[var(--neon-blue)]'
          >
            Hizmetler
          </a>
          <a
            href='#fiyatlar'
            className='transition-colors duration-200 hover:text-[var(--neon-blue)]'
          >
            Fiyatlar
          </a>
          <a
            href='#galeri'
            className='transition-colors duration-200 hover:text-[var(--neon-blue)]'
          >
            Galeri
          </a>
          <button
            type='button'
            onClick={handleScrollToAppointment}
            className='rounded-full border border-[var(--neon-blue)] px-5 py-2 text-sm font-semibold text-[var(--neon-blue)] shadow-sm transition-all duration-300 hover:bg-[var(--neon-blue)] hover:text-black hover:shadow-[0_0_20px_var(--neon-glow)]'
          >
            Randevu Al
          </button>
        </div>
        <button
          type='button'
          aria-label='Menüyü Aç/Kapat'
          className='flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-primary)] md:hidden'
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <span className='sr-only'>Menü</span>
          {isMenuOpen ? <X className='h-4 w-4' /> : <Menu className='h-4 w-4' />}
        </button>
      </nav>
      {isMenuOpen && (
        <div className='border-t border-[var(--border)] bg-[var(--bg-secondary)] px-4 pb-4 pt-2 md:hidden'>
          <div className='flex flex-col gap-2 text-sm font-medium text-[var(--text-secondary)]'>
            <a
              href='#hizmetler'
              className='rounded-xl px-3 py-2 hover:bg-[var(--bg-card)]'
              onClick={() => setIsMenuOpen(false)}
            >
              Hizmetler
            </a>
            <a
              href='#fiyatlar'
              className='rounded-xl px-3 py-2 hover:bg-[var(--bg-card)]'
              onClick={() => setIsMenuOpen(false)}
            >
              Fiyatlar
            </a>
            <a
              href='#galeri'
              className='rounded-xl px-3 py-2 hover:bg-[var(--bg-card)]'
              onClick={() => setIsMenuOpen(false)}
            >
              Galeri
            </a>
            <button
              type='button'
              onClick={() => {
                setIsMenuOpen(false);
                handleScrollToAppointment();
              }}
              className='mt-1 rounded-full border border-[var(--neon-blue)] bg-[var(--bg-primary)] px-4 py-2 text-sm font-semibold text-[var(--neon-blue)] shadow-sm hover:bg-[var(--neon-blue)] hover:text-black hover:shadow-[0_0_20px_var(--neon-glow)]'
            >
              Randevu Al
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

