export function Mark() {
  return (
    <svg className="mark" viewBox="0 0 100 100" aria-hidden="true">
      <circle r="50" cx="50" cy="50" fill="#10715b" />
      {[
        [50, 24],
        [40, 46],
        [60, 46],
        [30, 68],
        [50, 68],
        [70, 68],
      ].map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={i ? 6.5 : 8}
          fill={i ? "white" : "#f39b23"}
          style={{ animationDelay: (5 - i) * 65 + "ms" }}
        />
      ))}
    </svg>
  );
}
