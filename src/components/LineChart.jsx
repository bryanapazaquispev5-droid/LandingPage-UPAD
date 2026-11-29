export default function LineChart({ title, points }) {
  const top = 30;
  const bottom = 206;
  const left = 78;
  const right = 402;
  const step = points.length > 1 ? (right - left) / (points.length - 1) : 0;
  const xPos = (index) => Math.round(left + index * step);
  const y = (value) => bottom - ((value / 100) * (bottom - top));
  const linePoints = points.map((point, index) => `${xPos(index)},${y(point.value)}`).join(' ');

  return (
    <figure className="line-chart" aria-label={title}>
      <figcaption className="column-chart__title">{title}</figcaption>
      <svg className="line-chart__svg" viewBox="0 0 440 280" role="img" aria-label={points.map((point) => `${point.label}: ${point.value}%`).join('; ')}>
        {[100, 75, 50, 25, 0].map((tick) => {
          const yy = y(tick);
          return <g key={tick}><line className="line-chart__gridline" x1="52" x2="424" y1={yy} y2={yy} /><text className="line-chart__tick" x="40" y={yy + 4} textAnchor="end">{tick}</text></g>;
        })}
        <polyline className="line-chart__path" points={linePoints} pathLength="1" />
        {points.map((point, index) => (
          <g key={point.label}>
            <circle className="line-chart__point" cx={xPos(index)} cy={y(point.value)} r="8" style={{ '--point-color': point.color, '--point-delay': `${index * 150}ms` }} />
            <text className="line-chart__value" x={xPos(index)} y={y(point.value) - 17} textAnchor="middle">{point.value}%</text>
            <text className="line-chart__label" x={xPos(index)} y="232" textAnchor="middle">{point.shortLabel}</text>
          </g>
        ))}
      </svg>
    </figure>
  );
}
