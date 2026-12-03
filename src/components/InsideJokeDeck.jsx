import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { EK_BAAT_PROMPTS, INSIDE_JOKES } from '../data/chatData';

export default function InsideJokeDeck() {
  const [openIds, setOpenIds] = useState({ '01': true });
  const [promptIdx, setPromptIdx] = useState(0);

  const allOpen = INSIDE_JOKES.every((item) => openIds[item.num]);

  const toggleCard = (num) => {
    setOpenIds((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const toggleAll = () => {
    if (allOpen) {
      setOpenIds({});
    } else {
      const next = {};
      INSIDE_JOKES.forEach((item) => {
        next[item.num] = true;
      });
      setOpenIds(next);
    }
  };

  return (
    <section id="lore" className="py-12 sm:py-16 border-t border-[#181715]/12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 sm:mb-10">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B85D43] mb-2">
            Chapter 05 / Inside-Joke Archive
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#181715] tracking-tight">
            Malkin’s Lore &amp; Receipts
          </h2>
        </div>

        <button
          type="button"
          onClick={toggleAll}
          className="self-start sm:self-auto font-mono text-[11px] uppercase tracking-wider text-[#6B655D] hover:text-[#181715] border border-[#181715]/15 rounded-full px-3.5 py-1.5 bg-white transition cursor-pointer"
        >
          {allOpen ? 'Collapse All' : 'Expand All'}
        </button>
      </div>

      {/* Clean Expandable Editorial Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        {INSIDE_JOKES.map((item) => {
          const isOpen = Boolean(openIds[item.num]);
          return (
            <div
              key={item.num}
              className={`rounded-2xl border transition-colors ${
                isOpen
                  ? 'bg-white border-[#181715]/35 shadow-[0_10px_30px_rgba(24,23,21,0.06)]'
                  : 'bg-[#F3EDE2]/55 border-[#181715]/12 hover:border-[#181715]/28'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleCard(item.num)}
                className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 cursor-pointer"
                aria-expanded={isOpen}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-wider text-[#6B655D]">
                    <span className="text-[#8F6516] font-semibold">{item.num}</span>
                    <span>·</span>
                    <span>{item.tag}</span>
                  </div>
                  <h3 className="font-serif text-2xl text-[#181715]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm italic text-[#6B655D]">
                    {item.quote}
                  </p>
                </div>

                <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#181715]/15 bg-white text-[#181715]">
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-[#181715]/10 space-y-3 animate-fadeIn">
                  <p className="text-sm text-[#3F3B36] leading-relaxed pt-3">
                    {item.note}
                  </p>
                  <div className="rounded-lg bg-[#FDF3D7]/75 border border-[#E5A93C]/40 px-3.5 py-2.5 text-xs font-medium text-[#5E420C]">
                    {item.extra}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Yaachna Patr "Ek Baat Puchu?" Strip */}
      <div className="bg-white border border-[#181715]/15 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-2xl space-y-2">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#B85D43]">
            <span>Yaachna Patr Interactive</span>
            <span>·</span>
            <span>
              {promptIdx + 1} / {EK_BAAT_PROMPTS.length}
            </span>
          </div>
          <p
            key={promptIdx}
            className="font-serif text-2xl sm:text-3xl text-[#181715] leading-snug animate-fadeIn"
          >
            “{EK_BAAT_PROMPTS[promptIdx]}”
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPromptIdx((p) => (p + 1) % EK_BAAT_PROMPTS.length)}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#181715] bg-[#181715] hover:bg-[#2F2C27] text-[#FBF8F3] px-5 py-3 text-xs sm:text-sm font-medium shrink-0 transition cursor-pointer w-full sm:w-auto"
        >
          <span>Next “Ek Baat Puchu?”</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
