// Wireframe primitives — rough, hand-drawn feel
// Sketchy borders, placeholder shapes, lo-fi vocabulary

const wf = {
  ink: '#1a1a1a',
  paper: '#fafaf7',
  line: '#2a2a2a',
  ghost: '#c9c7bf',
  accent: '#ff6b35',
  accentSoft: '#ffe9de',
  blue: '#3d6edb',
  blueSoft: '#dde6ff',
  green: '#2f8a4a',
  greenSoft: '#d6ecdc',
  yellow: '#f5c518',
  yellowSoft: '#fff1bf',
  dark: '#0f0f0e',
  darkInk: '#e8e6df',
};

// Simple hand-drawn box with wobble via SVG filter (optional)
const Box = ({ children, style, dashed, fill, className, onClick }) => (
  <div
    onClick={onClick}
    className={className}
    style={{
      border: `1.5px ${dashed ? 'dashed' : 'solid'} ${wf.line}`,
      background: fill || 'transparent',
      padding: 10,
      position: 'relative',
      ...style,
    }}>
    {children}
  </div>
);

// Squiggly text placeholder line
const SquiggleLine = ({ width = '100%', thick = false }) => (
  <svg width={width} height={thick ? 10 : 6} style={{ display: 'block' }} preserveAspectRatio="none">
    <path
      d={`M 0 ${thick ? 5 : 3} Q 20 0 40 ${thick ? 5 : 3} T 80 ${thick ? 5 : 3} T 120 ${thick ? 5 : 3} T 160 ${thick ? 5 : 3} T 200 ${thick ? 5 : 3} T 240 ${thick ? 5 : 3} T 280 ${thick ? 5 : 3} T 320 ${thick ? 5 : 3} T 360 ${thick ? 5 : 3} T 400 ${thick ? 5 : 3} T 440 ${thick ? 5 : 3} T 480 ${thick ? 5 : 3} T 520 ${thick ? 5 : 3} T 560 ${thick ? 5 : 3} T 600 ${thick ? 5 : 3} T 640 ${thick ? 5 : 3} T 680 ${thick ? 5 : 3} T 720 ${thick ? 5 : 3} T 760 ${thick ? 5 : 3} T 800 ${thick ? 5 : 3}`}
      stroke={wf.line}
      strokeWidth={thick ? 2 : 1}
      fill="none"
    />
  </svg>
);

// A couple of scribbly lines of placeholder text
const Scribble = ({ lines = 3, width = '100%', gap = 7 }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap, width }}>
    {Array.from({ length: lines }).map((_, i) => (
      <div
        key={i}
        style={{
          height: 1.5,
          background: wf.line,
          width: i === lines - 1 ? '60%' : '100%',
          opacity: 0.8,
        }}
      />
    ))}
  </div>
);

// An "image" placeholder box with an X through it
const PlaceholderImg = ({ w = 60, h = 60, label }) => (
  <div
    style={{
      width: w,
      height: h,
      border: `1.5px solid ${wf.line}`,
      position: 'relative',
      flexShrink: 0,
    }}>
    <svg width={w} height={h} style={{ position: 'absolute', inset: 0 }}>
      <line x1="0" y1="0" x2={w} y2={h} stroke={wf.line} strokeWidth="1" />
      <line x1={w} y1="0" x2="0" y2={h} stroke={wf.line} strokeWidth="1" />
    </svg>
    {label && (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'grid',
          placeItems: 'center',
          fontFamily: 'var(--wf-mono)',
          fontSize: 9,
          color: wf.line,
          background: wf.paper,
          padding: '1px 3px',
          width: 'fit-content',
          margin: 'auto',
          height: 'fit-content',
        }}>
        {label}
      </div>
    )}
  </div>
);

// Sketchy button
const Btn = ({ children, primary, dashed, small, style }) => (
  <div
    style={{
      border: `1.5px ${dashed ? 'dashed' : 'solid'} ${wf.line}`,
      padding: small ? '3px 10px' : '6px 14px',
      fontFamily: 'var(--wf-hand)',
      fontSize: small ? 12 : 14,
      background: primary ? wf.ink : 'transparent',
      color: primary ? wf.paper : wf.ink,
      display: 'inline-block',
      transform: 'rotate(-0.2deg)',
      ...style,
    }}>
    {children}
  </div>
);

// Pill / tag
const Pill = ({ children, color, style }) => (
  <span
    style={{
      border: `1px solid ${wf.line}`,
      borderRadius: 100,
      padding: '2px 10px',
      fontFamily: 'var(--wf-hand)',
      fontSize: 11,
      background: color || 'transparent',
      display: 'inline-block',
      ...style,
    }}>
    {children}
  </span>
);

// A hand-drawn sparkline / chart
const Sparkline = ({ width = 200, height = 50, color = wf.line, points: overridePoints, fill }) => {
  const points = overridePoints || [8, 15, 12, 22, 18, 28, 24, 35, 30, 42, 38, 45];
  const max = Math.max(...points);
  const step = width / (points.length - 1);
  const path = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${i * step} ${height - (p / max) * (height - 6) - 3}`)
    .join(' ');
  return (
    <svg width={width} height={height} style={{ overflow: 'visible' }}>
      {fill && (
        <path
          d={`${path} L ${width} ${height} L 0 ${height} Z`}
          fill={fill}
          opacity="0.4"
        />
      )}
      <path d={path} stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

// Bar chart - hand-drawn
const BarChart = ({ width = 220, height = 80, bars, color = wf.line }) => {
  const data = bars || [40, 65, 30, 80, 55, 45, 70, 90, 60, 75];
  const max = Math.max(...data);
  const bw = (width - (data.length - 1) * 3) / data.length;
  return (
    <svg width={width} height={height}>
      {data.map((v, i) => {
        const h = (v / max) * (height - 4);
        return (
          <rect
            key={i}
            x={i * (bw + 3)}
            y={height - h - 2}
            width={bw}
            height={h}
            fill={color}
            stroke={wf.line}
            strokeWidth="1"
          />
        );
      })}
    </svg>
  );
};

// Retention heatmap (rough)
const RetentionGrid = ({ cols = 8, rows = 6, cellSize = 22 }) => {
  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (c > cols - 1 - r) continue; // triangular
      const intensity = Math.max(0, 1 - c * 0.13 - r * 0.05 + (Math.sin(r * c) * 0.1));
      cells.push(
        <rect
          key={`${r}-${c}`}
          x={c * cellSize}
          y={r * cellSize}
          width={cellSize - 2}
          height={cellSize - 2}
          fill={wf.line}
          opacity={Math.max(0.08, Math.min(0.95, intensity))}
          stroke={wf.line}
          strokeWidth="0.5"
        />
      );
    }
  }
  return (
    <svg width={cols * cellSize} height={rows * cellSize}>
      {cells}
    </svg>
  );
};

// Funnel visual (hand-drawn trapezoids)
const FunnelViz = ({ width = 260, height = 140, steps }) => {
  const data = steps || [100, 78, 52, 34, 22];
  const stepH = height / data.length;
  const maxW = width;
  return (
    <svg width={width} height={height}>
      {data.map((v, i) => {
        const topW = (data[i] / data[0]) * maxW;
        const botW = i < data.length - 1 ? (data[i + 1] / data[0]) * maxW : topW * 0.6;
        const y = i * stepH;
        return (
          <g key={i}>
            <polygon
              points={`${(maxW - topW) / 2},${y} ${(maxW + topW) / 2},${y} ${(maxW + botW) / 2},${y + stepH - 2} ${(maxW - botW) / 2},${y + stepH - 2}`}
              fill={wf.line}
              opacity={0.12 + i * 0.05}
              stroke={wf.line}
              strokeWidth="1"
            />
            <text
              x={maxW / 2}
              y={y + stepH / 2 + 3}
              textAnchor="middle"
              fontSize="11"
              fontFamily="var(--wf-hand)"
              fill={wf.line}>
              {v}%
            </text>
          </g>
        );
      })}
    </svg>
  );
};

// Arrow for annotations
const Arrow = ({ style, text, rotate = 0 }) => (
  <div style={{ position: 'absolute', fontFamily: 'var(--wf-hand)', fontSize: 11, color: wf.accent, ...style }}>
    {text && (
      <div style={{ transform: `rotate(${rotate}deg)`, whiteSpace: 'nowrap', marginBottom: 2 }}>
        ↯ {text}
      </div>
    )}
  </div>
);

// Annotation bubble
const Note = ({ children, style }) => (
  <div
    style={{
      fontFamily: 'var(--wf-hand)',
      fontSize: 11,
      color: wf.accent,
      padding: '4px 8px',
      border: `1px dashed ${wf.accent}`,
      background: wf.paper,
      transform: 'rotate(-1deg)',
      display: 'inline-block',
      ...style,
    }}>
    {children}
  </div>
);

Object.assign(window, {
  wf, Box, SquiggleLine, Scribble, PlaceholderImg, Btn, Pill,
  Sparkline, BarChart, RetentionGrid, FunnelViz, Arrow, Note,
});
