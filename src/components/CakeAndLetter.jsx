import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Check, Copy, Printer, RotateCcw, Sparkles } from 'lucide-react';
import { BIRTHDAY_LETTER } from '../data/chatData';
import { MinimalCakeSVG, SunflowerMark } from './Illustrations';

export default function CakeAndLetter() {
  const [litCandles, setLitCandles] = useState([true, true, true, true, true]);
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  const litCount = litCandles.filter(Boolean).length;
  const allOut = litCount === 0;

  const celebrate = () => {
    confetti({
      particleCount: 80,
      spread: 72,
      origin: { y: 0.62 },
      colors: ['#D99B26', '#E5A93C', '#B85D43', '#181715', '#FDF3D7'],
    });
  };

  const toggleCandle = (idx) => {
    setLitCandles((prev) => {
      const next = prev.map((v, i) => (i === idx ? !v : v));
      if (next.every((c) => !c) && !revealed) {
        setRevealed(true);
        celebrate();
      }
      return next;
    });
  };

  const blowAll = () => {
    setLitCandles([false, false, false, false, false]);
    setRevealed(true);
    celebrate();
  };

  const relight = () => {
    setLitCandles([true, true, true, true, true]);
  };

  const copyLetter = async () => {
    const text = [
      BIRTHDAY_LETTER.greeting,
      '',
      BIRTHDAY_LETTER.salutation,
      ...BIRTHDAY_LETTER.paragraphs,
      '',
      `${BIRTHDAY_LETTER.signOff} ${BIRTHDAY_LETTER.signature}`,
    ].join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="letter" className="py-10 sm:py-14 border-t border-[#181715]/12">
      <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B85D43] mb-2">
          Chapter 01 / 05 December
        </p>
        <h2 className="font-serif text-3xl sm:text-5xl text-[#181715] tracking-tight mb-3">
          Make a Wish, Richa
        </h2>
        <p className="text-sm sm:text-base text-[#4A4640]">
          Five candles for the 5th of December — tap each candle individually or blow them out together to unfold your letter.
        </p>
      </div>

      {/* Minimalist Cake Card */}
      <div className="max-w-lg mx-auto bg-white border border-[#181715]/15 rounded-2xl p-6 sm:p-10 text-center mb-10 shadow-[0_14px_40px_rgba(24,23,21,0.05)] no-print">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#6B655D] bg-[#FBF8F3] border border-[#181715]/10 px-3 py-1 rounded-full mb-4">
          <span
            className={`w-2 h-2 rounded-full ${
              allOut ? 'bg-[#8F6516]' : 'bg-[#D99B26] animate-pulse'
            }`}
          />
          <span>
            {allOut
              ? 'Wish locked in ✨'
              : `${litCount} of 5 candles lit`}
          </span>
        </div>

        <MinimalCakeSVG litCandles={litCandles} onToggleCandle={toggleCandle} />

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {!allOut ? (
            <button
              type="button"
              onClick={blowAll}
              className="rounded-full bg-[#181715] hover:bg-[#2F2C27] text-[#FBF8F3] px-7 py-3 text-sm font-medium transition cursor-pointer w-full sm:w-auto shadow-sm"
            >
              Blow Out the Candles
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={celebrate}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#181715] hover:bg-[#2F2C27] text-[#FBF8F3] px-5 py-2.5 text-sm font-medium transition cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#E5A93C]" />
                <span>Replay Confetti</span>
              </button>
              <button
                type="button"
                onClick={relight}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#181715]/20 bg-[#FBF8F3] hover:bg-[#F3EDE2] text-[#181715] px-4 py-2.5 text-sm font-medium transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Relight</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Ruled Stationery Letter */}
      {revealed ? (
        <article className="max-w-2xl mx-auto letter-paper border border-[#181715]/20 rounded-2xl p-7 sm:p-12 shadow-[0_24px_70px_rgba(24,23,21,0.08)] animate-fadeIn relative overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#181715]/15 pb-5 mb-7">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B85D43] mb-1">
                {BIRTHDAY_LETTER.dateStamp}
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#181715]">
                {BIRTHDAY_LETTER.greeting}
              </h3>
            </div>
            <SunflowerMark className="w-11 h-11 shrink-0" />
          </div>

          <p className="font-serif italic text-xl sm:text-2xl text-[#181715] mb-5">
            {BIRTHDAY_LETTER.salutation}
          </p>

          <div className="space-y-4 text-sm sm:text-base text-[#2D2A26] leading-[1.8]">
            {BIRTHDAY_LETTER.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-[#181715]/15 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="h-11 w-11 rounded-full bg-[#B85D43] text-[#FBF8F3] font-serif text-lg flex items-center justify-center shadow-inner shrink-0">
                25
              </div>
              <div>
                <p className="text-[11px] uppercase font-mono tracking-wider text-[#6B655D]">
                  {BIRTHDAY_LETTER.signOff}
                </p>
                <p className="font-hand text-3xl text-[#181715] leading-none mt-1">
                  {BIRTHDAY_LETTER.signature}
                </p>
              </div>
            </div>

            <div className="no-print flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={copyLetter}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#181715]/20 bg-[#FBF8F3] hover:bg-[#F3EDE2] px-3.5 py-2 text-xs font-medium text-[#181715] transition cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Text'}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#181715]/20 bg-[#FBF8F3] hover:bg-[#F3EDE2] px-3.5 py-2 text-xs font-medium text-[#181715] transition cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Save PDF</span>
              </button>
            </div>
          </div>
        </article>
      ) : (
        <div className="text-center no-print">
          <button
            type="button"
            onClick={blowAll}
            className="font-mono text-xs text-[#6B655D] underline underline-offset-4 hover:text-[#181715] transition cursor-pointer"
          >
            or unfold the letter directly →
          </button>
        </div>
      )}
    </section>
  );
}
