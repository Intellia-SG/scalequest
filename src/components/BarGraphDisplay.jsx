import React from 'react';

/**
 * BarGraphDisplay — renders a pixel-aligned scaled bar graph.
 *
 * Gridlines, Y-axis numbers, and bar heights share the exact 0%..100% coordinate
 * box (.bar-graph-plot) so every bar lands accurately on its gridline.
 *
 * props:
 *  - title: string
 *  - categories: [{ id, label, emoji, count }]
 *  - scaleValue: number (2, 5, 10, or 20)
 *  - axisMax?: number
 *  - highlightCategoryId?: string
 *  - showValues?: boolean (default false so reading questions don't spoil answers!)
 *  - showScaleNote?: boolean (default true; pass false for READ_SCALE questions)
 *  - guideLinesCount?: number (optional highlighted horizontal guide line at N * scaleValue)
 *  - editable?: boolean (Build-a-Graph mode)
 *  - placedCounts?: { [categoryId]: number }
 *  - targetCounts?: { [categoryId]: number }
 *  - showValidation?: boolean (highlights matched/wrong bars after Check)
 *  - onIncrement?: (id) => void
 *  - onDecrement?: (id) => void
 *  - onBarClick?: (cat) => void (optional bar inspector in Graph Detective)
 *  - size?: 'xs' | 'sm' | 'md'
 */
export default function BarGraphDisplay({
  title,
  categories = [],
  scaleValue = 5,
  axisMax,
  highlightCategoryId,
  showValues = false,
  showScaleNote = true,
  guideValue = null,
  editable = false,
  placedCounts = {},
  targetCounts = {},
  showValidation = false,
  onIncrement,
  onDecrement,
  onBarClick,
  size = 'md',
}) {
  const safeScale = scaleValue || 1;
  const maxCategoryCount = categories.reduce((m, cat) => {
    const val = editable ? Math.max(placedCounts[cat.id] ?? 0, targetCounts[cat.id] ?? 0) : (cat.count ?? 0);
    return Math.max(m, val);
  }, 0);
  const max = Math.max(axisMax ?? maxCategoryCount, safeScale);

  const gridLines = [];
  for (let v = 0; v <= max; v += safeScale) {
    gridLines.push(v);
  }
  if (gridLines[gridLines.length - 1] !== max) {
    gridLines.push(max);
  }

  return (
    <div className={`bar-graph-card bar-graph-${size}`}>
      {title && <div className="bar-graph-title">{title}</div>}

      <div className="bar-graph-chart-wrap">
        {/* Y-axis labels positioned cleanly at exact percentages */}
        <div className="bar-graph-axis" aria-hidden="true">
          {gridLines.map((v) => (
            <div
              key={v}
              className="bar-graph-axis-label"
              style={{ bottom: `${(v / max) * 100}%` }}
            >
              {v}
            </div>
          ))}
        </div>

        {/* Right side: plot box (gridlines + bars) and labels/controls below */}
        <div className="bar-graph-right">
          <div className="bar-graph-plot">
            {gridLines.map((v) => (
              <div
                key={v}
                className={`bar-graph-gridline ${v === 0 ? 'zero-line' : ''} ${guideValue === v ? 'guide-line' : ''}`}
                style={{ bottom: `${(v / max) * 100}%` }}
              />
            ))}

            {categories.map((cat) => {
              const realCount = editable ? (placedCounts[cat.id] ?? 0) : (cat.count ?? 0);
              const clampedCount = Math.min(Math.max(realCount, 0), max);
              const heightPct = max > 0 ? (clampedCount / max) * 100 : 0;
              const isHighlighted = highlightCategoryId === cat.id;
              const isMatched =
                editable &&
                targetCounts[cat.id] !== undefined &&
                realCount === targetCounts[cat.id] &&
                (showValidation || realCount > 0);
              const isWrong =
                editable &&
                showValidation &&
                targetCounts[cat.id] !== undefined &&
                realCount !== targetCounts[cat.id];

              return (
                <div key={cat.id} className="bar-graph-bar-slot">
                  <div
                    role={onBarClick ? 'button' : undefined}
                    tabIndex={onBarClick ? 0 : undefined}
                    onClick={onBarClick ? () => onBarClick(cat) : undefined}
                    onKeyDown={
                      onBarClick
                        ? (e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              onBarClick(cat);
                            }
                          }
                        : undefined
                    }
                    className={`bar-graph-bar ${onBarClick ? 'clickable' : ''} ${
                      isHighlighted ? 'highlight' : ''
                    } ${isMatched && showValidation ? 'bag-row-matched' : ''} ${
                      isWrong ? 'bag-row-wrong' : ''
                    }`}
                    style={{ height: `${heightPct}%` }}
                    title={cat.label}
                  >
                    {(showValues || editable) && realCount > 0 && (
                      <span className="bar-graph-value">{realCount}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Category labels + optional +/- buttons safely outside plot height */}
          <div className="bar-graph-labels-row">
            {categories.map((cat) => {
              const realCount = editable ? (placedCounts[cat.id] ?? 0) : (cat.count ?? 0);
              return (
                <div key={cat.id} className="bar-graph-cat-cell">
                  <div className="bar-graph-cat-label" title={cat.label}>
                    <span aria-hidden="true">{cat.emoji}</span> {cat.label}
                  </div>
                  {editable && (
                    <div className="bag-controls-inline">
                      <button
                        type="button"
                        className="bag-count-btn"
                        aria-label={`Shrink ${cat.label} bar`}
                        onClick={() => onDecrement?.(cat.id)}
                        disabled={realCount <= 0}
                      >
                        −
                      </button>
                      <button
                        type="button"
                        className="bag-count-btn"
                        aria-label={`Grow ${cat.label} bar`}
                        onClick={() => onIncrement?.(cat.id)}
                        disabled={realCount >= max}
                      >
                        +
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {scaleValue != null && (
        <div className="key-fact-box">
          <span className="key-value">
            {showScaleNote ? `📏 Scale: 1 line = ${scaleValue}` : '📏 Scale: 1 line = ? (Look at the numbers on the side!)'}
          </span>
        </div>
      )}
    </div>
  );
}
