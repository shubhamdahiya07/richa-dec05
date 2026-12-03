import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SunflowerMark } from './Illustrations';

export default function CoverPage({ onOpen }) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    setOpening(true);
    setTimeout(onOpen, 320);
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center px-4 py-8 sm:px-6 lg:px-8 paper-grid transition-all duration-300 ${
        opening ? 'opacity-0 scale-[0.99]' : 'opacity-100 scale-100'
      }`}
    >
      <article className="w-full max-w-2xl bg-white border border-[#181715]/18 shadow-[0_24px_70px_rgba(24,23,21,0.09)] rounded-2xl overflow-hidden relative">
        {/* Subtle Corner Registration Accents */}
        <span className="hidden sm:block absolute top-16 left-5 font-mono text-[10px] text-[#181715]/25 select-none">+</span>
        <span className="hidden sm:block absolute top-16 right-5 font-mono text-[10px] text-[#181715]/25 select-none">+</span>

        {/* Masthead top rule */}
        <div className="border-b border-[#181715]/12 px-6 sm:px-10 py-4 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#6B655D] bg-[#FBF8F3]">
          <span>Birthday Keepsake · 25th Edition</span>
          <span>05 December 2026</span>
        </div>

        {/* Cover Content */}
        <div className="px-6 sm:px-14 py-12 sm:py-16 text-center">
          <div className="flex justify-center mb-6">
            <div className="relative inline-flex items-center justify-center p-3 rounded-full border border-[#E5A93C]/35 bg-[#FDF3D7]/45">
              <SunflowerMark className="w-14 h-14 sm:w-16 sm:h-16 spin-slow" />
            </div>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#B85D43] mb-3">
            For Richa · Turning Twenty-Five
          </p>

          <h1 className="font-serif text-4xl sm:text-6xl text-[#181715] leading-[1.04] tracking-tight mb-5">
            Sunflowers, Momos &amp;{' '}
            <span className="italic font-normal text-[#8F6516]">2 AM Talks.</span>
          </h1>

          <div className="w-12 h-[1px] bg-[#181715]/20 mx-auto mb-5" />

          <p className="max-w-md mx-auto text-sm sm:text-base text-[#4A4640] leading-relaxed mb-9">
            Today you turn twenty-five — and across{' '}
            <span className="font-mono text-xs sm:text-sm bg-[#F3EDE2] px-1.5 py-0.5 rounded text-[#181715]">
              26,423
            </span>{' '}
            messages from July to November, here is a small keepsake made out of the
            moments, laughs, and late nights you probably didn’t realize you left behind.
          </p>

          <button
            type="button"
            onClick={handleOpen}
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#181715] hover:bg-[#2F2C27] text-[#FBF8F3] px-8 py-3.5 text-sm sm:text-base font-medium transition-all active:scale-[0.99] cursor-pointer w-full sm:w-auto shadow-md shadow-[#181715]/15"
          >
            <span>Open Your Birthday Edition</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Editorial Footer Strip */}
        <div className="border-t border-[#181715]/10 px-6 sm:px-10 py-4 bg-[#FBF8F3] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6B655D]">
          <span className="font-mono text-[11px] uppercase tracking-wider">
            Jul 25 – Nov 29, 2026
          </span>
          <span className="font-hand text-xl text-[#181715]">
            by Shubham · 05 Dec 2026
          </span>
        </div>
      </article>
    </div>
  );
}
