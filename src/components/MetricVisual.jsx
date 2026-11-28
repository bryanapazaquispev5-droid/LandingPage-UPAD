export default function MetricVisual({ type, title, value, label, color, percent }) {
  const circumference = 2 * Math.PI * 40;
  const pieEndAngle = (percent * 3.6) - 90;
  const pieEndX = 50 + 40 * Math.cos((pieEndAngle * Math.PI) / 180);
  const pieEndY = 50 + 40 * Math.sin((pieEndAngle * Math.PI) / 180);
  const pieSlice = `M50 50 L50 10 A40 40 0 ${percent > 50 ? 1 : 0} 1 ${pieEndX} ${pieEndY} Z`;

  return (
    <figure className={`metric-visual metric-visual--${type}`}>
      <figcaption className="metric-visual__title">{title}</figcaption>
      {type === 'dots' && (
        <div className="metric-visual__dots" role="img" aria-label={`${value}: ${label}`}>
          {Array.from({ length: 36 }, (_, i) => <span key={i} className={i === 0 ? 'is-active' : ''} style={{ '--metric-color': color, '--dot-delay': `${i * 9}ms` }} />)}
        </div>
      )}
      {type === 'donut' && (
        <div className="metric-visual__ring-wrap" role="img" aria-label={`${value}: ${label}`}>
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle className="metric-visual__ring-track" cx="50" cy="50" r="40" />
            <circle className="metric-visual__ring-value" cx="50" cy="50" r="40" style={{ '--ring-color': color, '--ring-circumference': circumference, '--ring-offset': circumference * (1 - percent / 100) }} />
          </svg>
          <strong>{value}</strong>
        </div>
      )}
      {type === 'pie' && (
        <div className="metric-visual__pie-wrap" role="img" aria-label={`${value}: ${label}`}>
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="40" fill="#e2e8f0" />
            <path className="metric-visual__pie-slice" d={pieSlice} fill={color} />
          </svg>
          <strong>{value}</strong>
        </div>
      )}
      {type === 'gauge' && (
        <div className="metric-visual__gauge-wrap" role="img" aria-label={`${value}: ${label}`}>
          <svg viewBox="0 0 120 82" aria-hidden="true">
            <path className="metric-visual__gauge-track" d="M 14 70 A 46 46 0 0 1 106 70" />
            <path className="metric-visual__gauge-value" d="M 14 70 A 46 46 0 0 1 106 70" style={{ '--gauge-color': color, '--gauge-offset': `${144.5 * (1 - percent / 100)}` }} />
            <line className="metric-visual__gauge-tick" x1="14" y1="70" x2="19" y2="70" />
            <line className="metric-visual__gauge-tick" x1="60" y1="24" x2="60" y2="31" />
            <line className="metric-visual__gauge-tick" x1="106" y1="70" x2="101" y2="70" />
          </svg>
          <strong>{value}</strong>
        </div>
      )}
      {type === 'multiplier' && (
        <div className="metric-visual__multiplier" role="img" aria-label={`${value}: ${label}`} style={{ '--metric-color': color }}>
          <span /><span /><span />
          <strong>{value}</strong>
        </div>
      )}
      <p className="metric-visual__label">{label}</p>
    </figure>
  );
}
