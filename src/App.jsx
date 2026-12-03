import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { ArrowUp, Menu, X } from 'lucide-react';
import CoverPage from './components/CoverPage';
import TimelineSection from './components/TimelineSection';
import NightOwlWrapped from './components/NightOwlWrapped';
import RichaProfile from './components/RichaProfile';
import InsideJokeDeck from './components/InsideJokeDeck';
import CakeAndLetter from './components/CakeAndLetter';
import { SunflowerMark } from './components/Illustrations';

const NAV_LINKS = [
  { href: '#letter', label: 'Cake & Letter' },
  { href: '#story', label: 'Our Story' },
  { href: '#wrapped', label: 'Midnight Club' },
  { href: '#richa', label: 'Who You Are' },
  { href: '#lore', label: 'Inside Jokes' },
];

export default function App() {
  const [opened, setOpened] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    if (!opened) return;
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0;
      setScrollPct(pct);
      setShowTop(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [opened]);

  const handleOpen = () => {
    setOpened(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.35 },
        colors: ['#D99B26', '#E5A93C', '#B85D43', '#181715'],
      });
    }, 180);
  };

  if (!opened) {
    return <CoverPage onOpen={handleOpen} />;
  }

  return (
    <div className="min-h-screen bg-[#FBF8F3] text-[#181715] animate-fadeIn">
      {/* Clean Sticky Editorial Header + Reading Progress Bar */}
      <header className="sticky top-0 z-30 border-b border-[#181715]/12 bg-[#FBF8F3]/92 backdrop-blur-md">
        <div
          className="h-[2px] bg-[#D99B26] transition-[width] duration-150"
          style={{ width: `${scrollPct}%` }}
        />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setOpened(false)}
            className="flex items-center gap-2 text-left cursor-pointer group"
            title="Back to cover"
          >
            <SunflowerMark className="w-6 h-6 transition-transform group-hover:rotate-12" />
            <span className="font-serif text-lg sm:text-xl text-[#181715]">
              Richa · 25
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-mono uppercase tracking-wider text-[#6B655D]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#181715] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileNavOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center h-9 w-9 rounded-full border border-[#181715]/15 text-[#181715] cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileNavOpen && (
          <nav className="md:hidden border-t border-[#181715]/10 bg-[#FBF8F3] px-4 py-3 flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileNavOpen(false)}
                className="py-2 text-sm font-medium text-[#181715] border-b border-[#181715]/6 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* Main Editorial Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tight, Punchy Editorial Masthead */}
        <section className="py-10 sm:py-14 paper-grid rounded-b-3xl px-4 sm:px-8 -mx-4 sm:-mx-6 lg:-mx-8 mb-2">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B655D] border border-[#181715]/15 bg-white px-3.5 py-1.5 rounded-full mb-5">
              <span>05 December 2026</span>
              <span>·</span>
              <span className="text-[#B85D43]">25th Edition</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-[#181715] leading-[1.02] tracking-tight mb-4">
              Happy 25th Birthday,{' '}
              <span className="italic font-normal text-[#8F6516]">Richa.</span>
            </h1>

            <p className="font-hand text-2xl sm:text-3xl text-[#4A4640] mb-4">
              Miss Momo · Malkin Ji · Chief of the 12 AM – 3 AM Club
            </p>

            <p className="max-w-xl mx-auto text-sm sm:text-base text-[#4A4640] leading-relaxed">
              Five months, 26,423 messages, and one very persistent 2 AM friendship — starting right where today begins.
            </p>
          </div>
        </section>

        <CakeAndLetter />
        <TimelineSection />
        <NightOwlWrapped />
        <RichaProfile />
        <InsideJokeDeck />
      </main>

      <footer className="border-t border-[#181715]/12 pt-8 pb-20 sm:py-8 px-4 text-center text-xs text-[#6B655D]">
        <p className="font-mono max-w-xs sm:max-w-none mx-auto leading-relaxed">
          05 DEC 2026 · CRAFTED FROM 26,423 MESSAGES · BY SHUBHAM
        </p>
      </footer>

      {/* Floating Back-to-Top Button */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="no-print fixed bottom-5 right-5 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#181715] text-[#FBF8F3] px-3.5 py-2.5 text-xs font-mono shadow-lg hover:bg-[#2F2C27] transition cursor-pointer"
          aria-label="Back to top"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          <span>Top</span>
        </button>
      )}
    </div>
  );
}
