import React, { useState } from 'react';

const MRR_DATA = [
  { month: 'Jul', value: 14200 },
  { month: 'Aug', value: 16800 },
  { month: 'Sep', value: 18500 },
  { month: 'Oct', value: 20900 },
  { month: 'Nov', value: 22400 },
  { month: 'Dec', value: 24850 },
];

const API_DATA = [
  { day: 'Mon', requests: 52000 },
  { day: 'Tue', requests: 61000 },
  { day: 'Wed', requests: 58000 },
  { day: 'Thu', requests: 72000 },
  { day: 'Fri', requests: 68500 },
  { day: 'Sat', requests: 49000 },
  { day: 'Sun', requests: 59600 },
];

export function RevenueAreaChart() {
  const [hovered, setHovered] = useState<number | null>(null);
  const max = 28000;
  const width = 480;
  const height = 180;
  const padX = 28;
  const padY = 20;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const points = MRR_DATA.map((d, i) => {
    const x = padX + (i / (MRR_DATA.length - 1)) * innerW;
    const y = padY + innerH - (d.value / max) * innerH;
    return { ...d, x, y };
  });

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - padY} L ${points[0].x} ${height - padY} Z`;

  return (
    <div className="w-100">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-100" style={{ height: '200px', overflow: 'visible' }} role="img" aria-label="Monthly Recurring Revenue growth chart">
        <defs>
          <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#mrrGrad)" />
        <path d={linePath} fill="none" stroke="#6366f1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        {points.map((p, i) => (
          <g key={p.month} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)} style={{ cursor: 'pointer' }}>
            <circle cx={p.x} cy={p.y} r={hovered === i ? 6 : 4} fill="#6366f1" stroke="#ffffff" strokeWidth="2" />
            <text x={p.x} y={height - 2} textAnchor="middle" fontSize="11" fill="currentColor" opacity="0.7">{p.month}</text>
            {hovered === i && (
              <g>
                <rect x={p.x - 32} y={p.y - 30} width="64" height="22" rx="4" fill="#0f172a" />
                <text x={p.x} y={p.y - 15} textAnchor="middle" fontSize="11" fill="#ffffff" fontWeight="600">
                  ${p.value.toLocaleString()}
                </text>
              </g>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

export function ApiUsageBarChart() {
  const [hovered, setHovered] = useState<number | null>(null);
  const max = 80000;
  const width = 480;
  const height = 180;
  const padX = 20;
  const padY = 20;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;
  const barW = 32;
  const step = innerW / API_DATA.length;

  return (
    <div className="w-100">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-100" style={{ height: '200px', overflow: 'visible' }} role="img" aria-label="7-day API requests bar chart">
        {API_DATA.map((d, i) => {
          const barH = (d.requests / max) * innerH;
          const x = padX + i * step + (step - barW) / 2;
          const y = padY + innerH - barH;
          return (
            <g key={d.day} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)} style={{ cursor: 'pointer' }}>
              <rect x={x} y={y} width={barW} height={barH} rx="6" fill={hovered === i ? '#4f46e5' : '#818cf8'} />
              <text x={x + barW / 2} y={height - 2} textAnchor="middle" fontSize="11" fill="currentColor" opacity="0.7">{d.day}</text>
              {hovered === i && (
                <text x={x + barW / 2} y={y - 6} textAnchor="middle" fontSize="11" fill="currentColor" fontWeight="600">
                  {(d.requests / 1000).toFixed(1)}k
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
