import React, { useEffect, useRef, useState } from 'react';
import { CHAT_STATS, HOURLY_DATA, TOP_REACTIONS } from '../data/chatData';

function useCountUp(target, active, duration = 900, decimals = 0) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(target * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, active, duration]);

  if (!active) return decimals ? target.toFixed(decimals) : target.toLocaleString();
  return decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString();
}

export default function NightOwlWrapped() {
  const [selectedHour, setSelectedHour] = useState(HOURLY_DATA[0]);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);
  const maxCount = Math.max(...HOURLY_DATA.map((d) => d.count));

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const totalDisp = useCountUp(CHAT_STATS.totalMessages, inView);
  const nightDisp = useCountUp(CHAT_STATS.nightPercent, inView, 900, 1);
  const reelsDisp = useCountUp(CHAT_STATS.totalReels, inView);
  const streakDisp = useCountUp(CHAT_STATS.longestStreakDays, inView);

  const richaMsgPct = Math.round((CHAT_STATS.richaMessages / CHAT_STATS.totalMessages) * 100);
  const richaReelPct = Math.round((CHAT_STATS.richaReels / CHAT_STATS.totalReels) * 100);

  return (
    <section
      id="wrapped"
      ref={sectionRef}
      className="py-12 sm:py-16 border-t border-[#181715]/12"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B85D43] mb-2">
            Chapter 03 / Chat Analytics
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#181715] tracking-tight">
            The 12 AM – 3 AM Club
          </h2>
        </div>
        <p className="font-mono text-xs text-[#6B655D]">{CHAT_STATS.dateRange}</p>
      </div>

      {/* Matte Charcoal Editorial Feature Card */}
      <div className="bg-[#181715] text-[#FBF8F3] rounded-2xl p-5 sm:p-8 lg:p-10 shadow-[0_18px_50px_rgba(24,23,21,0.14)]">
        {/* 4 Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-8 border-b border-white/12">
          {/* Stat 1 */}
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A8A299]">
              Total Messages
            </p>
            <p className="font-serif text-4xl sm:text-5xl text-[#FBF8F3] tracking-tight">
              {totalDisp}
            </p>
            <p className="text-xs text-[#D6D0C6]">
              Richa {CHAT_STATS.richaMessages.toLocaleString()} · Shubham{' '}
              {CHAT_STATS.shubhamMessages.toLocaleString()}
            </p>
            <div className="w-full h-1 bg-white/15 rounded-full overflow-hidden mt-1.5">
              <div
                className="h-full bg-[#E5A93C] rounded-full"
                style={{ width: `${richaMsgPct}%` }}
              />
            </div>
            <p className="text-xs italic text-[#E5A93C] pt-1">
              Someone clearly wins word count.
            </p>
          </div>

          {/* Stat 2 */}
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A8A299]">
              10 PM – 4 AM Share
            </p>
            <p className="font-serif text-4xl sm:text-5xl text-[#FBF8F3] tracking-tight">
              {nightDisp}%
            </p>
            <p className="text-xs text-[#D6D0C6]">
              {CHAT_STATS.nightMessages.toLocaleString()} late-night texts
            </p>
            <p className="text-xs italic text-[#E5A93C] pt-2">
              Peak hour: {CHAT_STATS.peakHour} ({CHAT_STATS.peakHourCount.toLocaleString()} msgs)
            </p>
          </div>

          {/* Stat 3 */}
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A8A299]">
              Reels Exchanged
            </p>
            <p className="font-serif text-4xl sm:text-5xl text-[#FBF8F3] tracking-tight">
              {reelsDisp}
            </p>
            <p className="text-xs text-[#D6D0C6]">
              Richa {CHAT_STATS.richaReels.toLocaleString()} · Shubham{' '}
              {CHAT_STATS.shubhamReels.toLocaleString()}
            </p>
            <div className="w-full h-1 bg-white/15 rounded-full overflow-hidden mt-1.5">
              <div
                className="h-full bg-[#E5A93C] rounded-full"
                style={{ width: `${richaReelPct}%` }}
              />
            </div>
            <p className="text-xs italic text-[#E5A93C] pt-1">
              “nhi mtlab reel reel khelna h”
            </p>
          </div>

          {/* Stat 4 */}
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A8A299]">
              Unbroken Streak
            </p>
            <p className="font-serif text-4xl sm:text-5xl text-[#FBF8F3] tracking-tight">
              {streakDisp} Days
            </p>
            <p className="text-xs text-[#D6D0C6]">
              {CHAT_STATS.activeDays} active days total
            </p>
            <p className="text-xs italic text-[#E5A93C] pt-2">
              Attendance never short here.
            </p>
          </div>
        </div>

        {/* 24-Hour Clock Distribution */}
        <div className="py-8 border-b border-white/12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#FBF8F3]">
                Hourly Chat Rhythm (IST)
              </h3>
              <p className="text-xs sm:text-sm text-[#A8A299] mt-0.5">
                Gold bars mark the 10 PM – 3 AM Midnight Club. Tap or hover any hour.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-lg bg-white/8 border border-white/12 px-3.5 py-2 font-mono text-xs self-start sm:self-auto">
              <span className="text-[#A8A299]">HOUR:</span>
              <span className="text-[#E5A93C] font-medium">{selectedHour.label}</span>
              <span className="text-white/40">·</span>
              <span className="text-[#FBF8F3]">
                {selectedHour.count.toLocaleString()} msgs
              </span>
            </div>
          </div>

          <div className="h-44 sm:h-52 flex items-end gap-[3px] sm:gap-1.5 pt-4">
            {HOURLY_DATA.map((item) => {
              const pct = Math.max(3, Math.round((item.count / maxCount) * 100));
              const isSelected = selectedHour.hour === item.hour;
              return (
                <button
                  key={item.hour}
                  type="button"
                  onMouseEnter={() => setSelectedHour(item)}
                  onClick={() => setSelectedHour(item)}
                  className="flex-1 h-full flex flex-col justify-end items-center focus:outline-none cursor-pointer group"
                  aria-label={`${item.label}: ${item.count} messages`}
                >
                  <div
                    style={{ height: `${pct}%` }}
                    className={`w-full rounded-t-sm transition-all duration-150 ${
                      item.isNight
                        ? isSelected
                          ? 'bg-[#F3D88C]'
                          : 'bg-[#E5A93C] opacity-85 group-hover:opacity-100'
                        : isSelected
                        ? 'bg-[#FBF8F3]'
                        : 'bg-[#43403B] group-hover:bg-[#6E6960]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="flex justify-between font-mono text-[10px] sm:text-[11px] text-[#A8A299] pt-3 border-t border-white/10 mt-2">
            <span>12 AM</span>
            <span>5 AM</span>
            <span>12 PM</span>
            <span>6 PM</span>
            <span>11 PM</span>
          </div>

          <p className="mt-3 text-xs sm:text-sm text-[#D6D0C6] italic">
            <span className="font-mono not-italic text-[11px] text-[#E5A93C] mr-2">
              [{selectedHour.label}]
            </span>
            {selectedHour.quip}
          </p>
        </div>

        {/* Top Reactions */}
        <div className="pt-7">
          <div className="flex items-center justify-between gap-2 mb-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A8A299]">
              Signature Chat Reactions
            </p>
            <span className="font-hand text-lg text-[#E5A93C]">(😒 not invited)</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
            {TOP_REACTIONS.map((rx) => (
              <div
                key={rx.emoji}
                className="rounded-xl bg-white/5 border border-white/10 px-3 py-3 text-center hover:border-white/25 transition-colors"
              >
                <div className="text-xl mb-1">{rx.emoji}</div>
                <div className="font-mono text-xs font-medium text-[#FBF8F3]">
                  {rx.count}
                </div>
                <div className="text-[11px] text-[#A8A299] mt-0.5 leading-tight">
                  {rx.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
