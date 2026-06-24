// The Talent Passport stamp — PathFinder's signature visual element.
// A passport-stamp-style circular badge showing the three layer scores as concentric arcs.

export function PassportStamp({ traitlabAvg, aim23Avg, cognitiveAvg, size = 180, animate = true }) {
  const cx = size / 2;
  const cy = size / 2;
  const layers = [
    { value: traitlabAvg, color: '#3D5AFE', radius: size * 0.42, label: 'TL' },
    { value: aim23Avg, color: '#1FA67A', radius: size * 0.33, label: 'AIM' },
    { value: cognitiveAvg, color: '#7B6EF6', radius: size * 0.24, label: 'COG' },
  ];

  const arc = (radius, pct) => {
    const circumference = 2 * Math.PI * radius;
    const dash = (pct / 10) * circumference;
    return { strokeDasharray: `${dash} ${circumference}`, circumference };
  };

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width={size}
      height={size}
      className={animate ? 'stamp-in' : ''}
      role="img"
      aria-label="Talent Passport composite score badge"
    >
      <circle cx={cx} cy={cy} r={size * 0.46} fill="none" stroke="#E7E3D8" strokeWidth="1" strokeDasharray="2 4" />
      {layers.map((layer, i) => {
        const { strokeDasharray } = arc(layer.radius, layer.value);
        return (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={layer.radius}
            fill="none"
            stroke={layer.color}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={strokeDasharray}
            transform={`rotate(-90 ${cx} ${cy})`}
            opacity="0.92"
          />
        );
      })}
      <text x={cx} y={cy - 4} textAnchor="middle" fontFamily="Fraunces, serif" fontSize={size * 0.16} fontWeight="600" fill="#252119">
        {Math.round(((traitlabAvg + aim23Avg + cognitiveAvg) / 3) * 10)}
      </text>
      <text x={cx} y={cy + size * 0.1} textAnchor="middle" fontFamily="Inter, sans-serif" fontSize={size * 0.05} letterSpacing="0.08em" fill="#9C9788">
        PASSPORT
      </text>
    </svg>
  );
}

export function MiniBadge({ label, value, color }) {
  return (
    <div className="flex items-center gap-2">
      <svg width="28" height="28" viewBox="0 0 28 28">
        <circle cx="14" cy="14" r="11" fill="none" stroke="#E7E3D8" strokeWidth="3" />
        <circle
          cx="14" cy="14" r="11" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round"
          strokeDasharray={`${(value / 10) * 2 * Math.PI * 11} ${2 * Math.PI * 11}`}
          transform="rotate(-90 14 14)"
        />
      </svg>
      <div>
        <div className="text-[12px] font-semibold font-mono">{value.toFixed(1)}</div>
        <div className="text-[9px] text-slate-400">{label}</div>
      </div>
    </div>
  );
}
