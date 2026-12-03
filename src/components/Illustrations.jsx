import React from 'react';

export function SunflowerMark({ className = 'w-14 h-14' }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      {/* Petals */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = i * 30;
        return (
          <ellipse
            key={i}
            cx="40"
            cy="15"
            rx="5.2"
            ry="13"
            fill="#E5A93C"
            stroke="#181715"
            strokeWidth="1.2"
            transform={`rotate(${angle} 40 40)`}
          />
        );
      })}
      {/* Center */}
      <circle cx="40" cy="40" r="13.5" fill="#2A241E" stroke="#181715" strokeWidth="1.5" />
      <circle cx="36" cy="37" r="1.2" fill="#E5A93C" />
      <circle cx="43" cy="36" r="1.2" fill="#E5A93C" />
      <circle cx="40" cy="43" r="1.2" fill="#E5A93C" />
      <circle cx="35" cy="43" r="1" fill="#E5A93C" />
      <circle cx="44" cy="42" r="1" fill="#E5A93C" />
    </svg>
  );
}

export function MinimalCakeSVG({ litCandles, onToggleCandle }) {
  const candleX = [82, 110, 138, 166, 194];
  const candleStripes = ['#D99B26', '#B85D43', '#181715', '#D99B26', '#B85D43'];

  return (
    <svg
      viewBox="0 0 276 225"
      className="w-full max-w-[280px] sm:max-w-[310px] mx-auto select-none"
      role="img"
      aria-label="Interactive birthday cake with 5 candles for 5 December"
    >
      {/* Clean Plate */}
      <ellipse cx="138" cy="204" rx="108" ry="10" fill="#EAE3D5" stroke="#181715" strokeWidth="1.4" />
      <line x1="48" y1="204" x2="228" y2="204" stroke="#D5CCB9" strokeWidth="1" />

      {/* Bottom Tier */}
      <rect x="48" y="142" width="180" height="58" rx="8" fill="#FFFFFF" stroke="#181715" strokeWidth="1.6" />
      <path
        d="M48 156c15 7 30 7 45 0s30-7 45 0 30 7 45 0 30-7 45 0v-6a8 8 0 0 0-8-8H56a8 8 0 0 0-8 8v6Z"
        fill="#F3EDE2"
        stroke="#181715"
        strokeWidth="1.3"
      />
      <circle cx="84" cy="177" r="2.2" fill="#D99B26" />
      <circle cx="116" cy="182" r="2.2" fill="#B85D43" />
      <circle cx="152" cy="176" r="2.2" fill="#181715" />
      <circle cx="188" cy="181" r="2.2" fill="#D99B26" />

      {/* Top Tier */}
      <rect x="68" y="92" width="140" height="50" rx="8" fill="#FDF3D7" stroke="#181715" strokeWidth="1.6" />
      <path
        d="M68 104c11.6 6 23.3 6 35 0s23.3-6 35 0 23.3 6 35 0 23.3-6 35 0v-4a8 8 0 0 0-8-8H76a8 8 0 0 0-8 8v4Z"
        fill="#FFFFFF"
        stroke="#181715"
        strokeWidth="1.3"
      />
      <text
        x="138"
        y="128"
        textAnchor="middle"
        fill="#181715"
        fontSize="14"
        fontWeight="600"
        fontFamily="Caveat, cursive"
      >
        05 Dec • Richa
      </text>

      {/* 5 Clickable Candles */}
      {candleX.map((x, idx) => {
        const isLit = litCandles[idx];
        return (
          <g
            key={idx}
            onClick={() => onToggleCandle(idx)}
            className="cursor-pointer outline-none focus:outline-none [-webkit-tap-highlight-color:transparent]"
            role="button"
            tabIndex={0}
            aria-label={`Candle ${idx + 1} ${isLit ? 'lit' : 'blown out'}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onToggleCandle(idx);
              }
            }}
          >
            <rect x={x - 12} y="22" width="24" height="70" fill="transparent" />
            <rect
              x={x - 4}
              y="54"
              width="8"
              height="38"
              rx="2"
              fill="#FFFFFF"
              stroke="#181715"
              strokeWidth="1.4"
            />
            <line x1={x - 3} y1="65" x2={x + 3} y2="62" stroke={candleStripes[idx]} strokeWidth="2.2" />
            <line x1={x - 3} y1="76" x2={x + 3} y2="73" stroke={candleStripes[idx]} strokeWidth="2.2" />
            <line x1={x} y1="48" x2={x} y2="54" stroke="#181715" strokeWidth="1.5" strokeLinecap="round" />

            {isLit ? (
              <g className="candle-flame">
                <circle cx={x} cy="39" r="11" fill="rgba(217, 155, 38, 0.22)" />
                <path
                  d={`M${x} 26c4.2 5.5 6 9 6 12.5a6 6 0 1 1-12 0c0-3.5 1.8-7 6-12.5Z`}
                  fill="#D99B26"
                  stroke="#181715"
                  strokeWidth="1"
                />
                <path
                  d={`M${x} 32c2.2 3 3 5 3 7a3 3 0 1 1-6 0c0-2 .8-4 3-7Z`}
                  fill="#FEF3C7"
                />
              </g>
            ) : (
              <path
                d={`M${x} 45c-2.5-5 2.5-8 0-13`}
                stroke="#6B655D"
                strokeWidth="1.4"
                strokeLinecap="round"
                fill="none"
                className="smoke-wisp"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}
