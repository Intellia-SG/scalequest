import React from 'react';

/**
 * BarGraphDisplay — renders a scaled bar graph.
 *
 * props:
 *  - title: string
 *  - categories: [{ id, label, emoji, count }]   count = REAL value (bar height)
 *  - scaleValue: number   (gridline value: 2, 5, 10, or 20)
 *  - axisMax?: number     (top gridline value; derived from categories if omitted)
 *  - highlightCategoryId?: string   (glow one bar)
 *  - editable?: boolean   (Build-a-Graph mode)
 *  - placedCounts?: { [categoryId]: number }  REAL value currently drawn (editable mode)
 *  - targetCounts?: { [categoryId]: number }  REAL value target (editable mode, for the green-lock check)
 *  - onIncrement?: (id) => void
 *  - onDecrement?: (id) => void
 *  - size?: 'sm' | 'md'
 */
export default function BarGraphDisplay({
  title,
  categories = [],
  scaleValue,
  axisMax,
  highlightCategoryId,
  editable = false,
  placedCounts = {},
  targetCounts = {},
  onIncrement,
  onDecrement,
  size = 'md',
}) {
  const relevantCounts = categories.map((cat) =>
    editable ? Math.max(placedCounts[cat.id] ?? 0, targetCounts[cat.id] ?? 0) : cat.count
  );
  const max = axisMax ?? Math.max(scaleValue || 1, ...relevantCounts, 1);

  const gridLines = [];
  for (let v = max; v >= 0; v -= (scaleValue || 1)) gridLines.push(v);
  if (gridLines[gridLines.length - 1] !== 0) gridLines.push(0);

  return (
    <div className={`bar-graph-card bar-graph-${size}`}>
      {title && <div className="bar-graph-title">{title}</div>}

      <div className="bar-graph-chart">
        <div className="bar-graph-axis">
          {gridLines.map((v) => (
            <div key={v} className="bar-graph-axis-label">{v}</div>
          ))}
        </div>

        <div className="bar-graph-plot">
          {gridLines.map((v) => (
            <div key={v} className="bar-graph-gridline" style={{ bottom: `${(v / max) * 100}%` }} />
          ))}

          <div className="bar-graph-bars">
            {categories.map((cat) => {
              const realCount = editable ? (placedCounts[cat.id] ?? 0) : cat.count;
              const heightPct = max > 0 ? (realCount / max) * 100 : 0;
              const isHighlighted = !editable && highlightCategoryId === cat.id;
              const isMatched = editable && targetCounts[cat.id] !== undefined && realCount === targetCounts[cat.id];

              return (
                <div key={cat.id} className="bar-graph-column">
                  {editable && (
                    <button
                      type="button"
                      className="bag-count-btn"
                      aria-label={`Grow ${cat.label} bar`}
                      onClick={() => onIncrement?.(cat.id)}
                    >
                      +
                    </button>
                  )}

                  <div className="bar-graph-bar-track">
                    <div
                      className={`bar-graph-bar ${isHighlighted ? 'highlight' : ''} ${isMatched ? 'bag-row-matched' : ''}`}
                      style={{ height: `${heightPct}%` }}
                    >
                      <span className="bar-graph-value">{realCount}</span>
                    </div>
                  </div>

                  {editable && (
                    <button
                      type="button"
                      className="bag-count-btn"
                      aria-label={`Shrink ${cat.label} bar`}
                      onClick={() => onDecrement?.(cat.id)}
                      disabled={realCount <= 0}
                    >
                      −
                    </button>
                  )}

                  <div className="bar-graph-cat-label">
                    <span aria-hidden="true">{cat.emoji}</span> {cat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {scaleValue != null && (
        <div className="key-fact-box">
          <span className="key-value">📏 Scale: 1 line = {scaleValue}</span>
        </div>
      )}
    </div>
  );
}
