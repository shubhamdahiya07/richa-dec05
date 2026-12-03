import React from 'react';
import { RICHA_ANCHOR_NOTE, RICHA_PROFILE_CARDS } from '../data/chatData';
import { SunflowerMark } from './Illustrations';

const VARIANT_STYLES = {
  linen: 'bg-[#F3EDE2] border-[#181715]/15 text-[#181715]',
  dark: 'bg-[#181715] border-[#181715] text-[#FBF8F3]',
  butter: 'bg-[#FDF3D7] border-[#E5A93C]/50 text-[#181715]',
  white: 'bg-white border-[#181715]/12 text-[#181715]',
};

export default function RichaProfile() {
  return (
    <section id="richa" className="py-12 sm:py-16 border-t border-[#181715]/12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 sm:mb-10">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B85D43] mb-2">
            Chapter 04 / Portrait
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#181715] tracking-tight">
            The Little Things That Make You, You
          </h2>
        </div>
        <p className="font-hand text-xl text-[#6B655D]">
          “malkin ke liye aesthetics jaruri h”
        </p>
      </div>

      {/* Asymmetric Editorial Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-4 sm:mb-5">
        {RICHA_PROFILE_CARDS.map((card) => {
          const isDark = card.variant === 'dark';
          const style = VARIANT_STYLES[card.variant] || VARIANT_STYLES.white;
          return (
            <article
              key={card.tag}
              className={`border rounded-2xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 ${style} ${card.span}`}
            >
              {isDark && (
                <SunflowerMark className="w-16 h-16 absolute -bottom-3 -right-3 opacity-25 pointer-events-none" />
              )}

              <div>
                <span
                  className={`inline-block font-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-full mb-4 border ${
                    isDark
                      ? 'text-[#E5A93C] bg-white/10 border-white/15'
                      : 'text-[#8F6516] bg-white/80 border-[#E5A93C]/45'
                  }`}
                >
                  {card.tag}
                </span>

                <h3
                  className={`font-serif text-2xl sm:text-3xl mb-2.5 ${
                    isDark ? 'text-[#FBF8F3]' : 'text-[#181715]'
                  }`}
                >
                  {card.title}
                </h3>

                <p
                  className={`text-sm leading-relaxed ${
                    isDark ? 'text-[#D6D0C6]' : 'text-[#4A4640]'
                  }`}
                >
                  {card.body}
                </p>
              </div>

              {card.pullQuote && (
                <p className="mt-5 pt-4 border-t border-[#181715]/10 font-serif italic text-lg text-[#8F6516]">
                  {card.pullQuote}
                </p>
              )}
            </article>
          );
        })}
      </div>

      {/* Full-width Anchor Footer Card */}
      <article className="bg-white border border-[#181715]/15 rounded-2xl p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <span className="inline-block font-mono text-[10px] uppercase tracking-[0.18em] text-[#B85D43]">
            {RICHA_ANCHOR_NOTE.tag}
          </span>
          <h3 className="font-serif text-2xl text-[#181715]">
            {RICHA_ANCHOR_NOTE.title}
          </h3>
          <p className="text-sm text-[#4A4640] leading-relaxed">
            {RICHA_ANCHOR_NOTE.body}
          </p>
        </div>
        <span className="font-hand text-2xl text-[#8F6516] shrink-0">
          rare &amp; genuine ✨
        </span>
      </article>
    </section>
  );
}
