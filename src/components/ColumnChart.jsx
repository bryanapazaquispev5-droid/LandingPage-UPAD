export default function ColumnChart({ title, bars, ticks, className = '' }) {
  return (
    <figure className={`column-chart ${className}`} aria-label={title}>
      <figcaption className="column-chart__title">{title}</figcaption>
      <div className="column-chart__body">
        <div className="column-chart__plot" style={{ '--bar-count': bars.length }}>
          <div className="column-chart__grid" aria-hidden="true">
            {[...ticks].reverse().map((tick) => (
              <div className="column-chart__gridline" key={tick}>
                <span className="column-chart__tick">{tick}</span>
              </div>
            ))}
          </div>
          <div className="column-chart__bars">
            {bars.map((bar, index) => (
              <div className="column-chart__item" key={bar.label}>
                <div className="column-chart__bar-space">
                  <div className="column-chart__mark" style={{
                    '--bar-height': `${(bar.value / bar.max) * 100}%`,
                    '--bar-delay': `${index * 140}ms`,
                  }}>
                    <span className="column-chart__bar" style={{ '--bar-color': bar.color }} aria-hidden="true" />
                    <strong className="column-chart__value">{bar.displayValue}</strong>
                  </div>
                </div>
                <span className="column-chart__label">{bar.emoji && <span aria-hidden="true">{bar.emoji} </span>}{bar.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}
