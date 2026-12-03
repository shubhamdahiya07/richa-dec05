import React from 'react';
import { TIMELINE_CHAPTERS } from '../data/chatData';

export default function TimelineSection() {
  return (
    <section id="story" className="py-12 sm:py-16 border-t border-[#181715]/12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-10 sm:mb-12">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B85D43] mb-2">
            Chapter 02 / Five Months in Five Moments
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#181715] tracking-tight">
            How It Unfolded
          </h2>
        </div>
        <p className="font-hand text-xl text-[#6B655D]">
          from school strangers to 2 AM favorites
        </p>
      </div>

      {/* Editorial Spine Timeline — spacious on mobile, tablet & desktop */}
      <div className="relative pl-6 sm:pl-8 md:pl-0">
        {/* Vertical Spine Line */}
        <div className="absolute left-2 sm:left-3 md:left-[210px] lg:left-[240px] top-2 bottom-2 w-[1px] bg-[#181715]/18" />

        <div className="space-y-6 sm:space-y-8">
          {TIMELINE_CHAPTERS.map((item, idx) => (
            <div
              key={item.date}
              className="relative grid grid-cols-1 md:grid-cols-[210px_1fr] lg:grid-cols-[240px_1fr] gap-3 md:gap-10 items-start"
            >
              {/* Node Dot */}
              <span
                className="absolute -left-[21px] sm:-left-[25px] md:left-[205px] lg:left-[235px] top-2.5 h-3 w-3 rounded-full bg-[#E5A93C] border-2 border-[#181715] z-10"
                aria-hidden="true"
              />

              {/* Left Column: Date & Index */}
              <div className="md:text-right md:pr-6 pt-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8F6516] font-semibold block">
                  {item.date}
                </span>
                <span className="font-mono text-[11px] text-[#9A938A]">
                  Moment 0{idx + 1}
                </span>
              </div>

              {/* Right Column: Story Card */}
              <article className="bg-white border border-[#181715]/12 rounded-xl p-5 sm:p-6 hover:border-[#181715]/30 transition-colors shadow-[0_6px_24px_rgba(24,23,21,0.03)]">
                <h3 className="font-serif text-2xl sm:text-3xl text-[#181715] leading-snug mb-2">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-[#4A4640] leading-relaxed mb-4">
                  {item.summary}
                </p>
                <p className="text-xs sm:text-sm italic text-[#6B655D] border-l-2 border-[#E5A93C] pl-3 py-0.5">
                  {item.quote}
                </p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
