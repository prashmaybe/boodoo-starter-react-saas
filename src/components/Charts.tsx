import React from 'react';
import { MRR_DATA } from '../data/mockSaaS';

export const MrrChart: React.FC = () => {
  const max = 28000;
  const w = 480;
  const h = 180;
  const px = 28;
  const py = 20;
  const iw = w - px * 2;
  const ih = h - py * 2;

  const pts = MRR_DATA.map((d, i) => ({
    ...d,
    x: px + (i / (MRR_DATA.length - 1)) * iw,
    y: py + ih - (d.v / max) * ih,
  }));

  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const area = `${line} L ${pts[pts.length - 1].x} ${h - py} L ${pts[0].x} ${h - py} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-100" style={{ height: '200px' }} role="img" aria-label="MRR Growth Chart">
      <defs>
        <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6366f1" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#mrrGrad)" />
      <path d={line} fill="none" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((p) => (
        <g key={p.m}>
          <circle cx={p.x} cy={p.y} r="4" fill="#6366f1" />
          <text x={p.x} y={h - 4} textAnchor="middle" fontSize="11" fill="currentColor" opacity="0.65">
            {p.m}
          </text>
        </g>
      ))}
    </svg>
  );
};
