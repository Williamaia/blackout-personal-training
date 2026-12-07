"use client";

export function LineChart({
  values,
  labels,
  suffix = "",
}: {
  values: number[];
  labels: string[];
  suffix?: string;
}) {
  const width = 320;
  const height = 140;
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const span = Math.max(max - min, 1);
  const points = values.map((value, index) => {
    const x = values.length === 1 ? width / 2 : (index / (values.length - 1)) * width;
    const y = height - ((value - min) / span) * (height - 16) - 8;
    return `${x},${y}`;
  });

  if (values.length === 0) return null;

  return (
    <div>
      <svg viewBox={`0 0 ${width} ${height}`} className="h-36 w-full">
        <polyline
          fill="none"
          stroke="#E32636"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
          points={points.join(" ")}
        />
        {values.map((value, index) => {
          const x = values.length === 1 ? width / 2 : (index / (values.length - 1)) * width;
          const y = height - ((value - min) / span) * (height - 16) - 8;
          return <circle key={`${value}-${index}`} cx={x} cy={y} r="4" fill="#E32636" />;
        })}
      </svg>
      <div className="flex justify-between text-[10px] uppercase tracking-[0.12em] text-muted">
        <span>
          {labels[0]} {values[0]}
          {suffix}
        </span>
        <span>
          {labels[labels.length - 1]} {values[values.length - 1]}
          {suffix}
        </span>
      </div>
    </div>
  );
}

export function BarChart({
  values,
  labels,
}: {
  values: number[];
  labels: string[];
}) {
  const max = Math.max(...values, 1);
  return (
    <div className="flex h-40 items-end gap-2">
      {values.map((value, index) => (
        <div key={`${labels[index]}-${index}`} className="flex min-w-0 flex-1 flex-col items-center gap-2">
          <div className="flex h-32 w-full items-end rounded-xl bg-white/5">
            <div
              className="w-full rounded-xl bg-accent"
              style={{ height: `${Math.max(6, (value / max) * 100)}%` }}
              title={`${labels[index]}: ${value}`}
            />
          </div>
          <span className="truncate text-[10px] uppercase tracking-[0.12em] text-muted">{labels[index]}</span>
        </div>
      ))}
    </div>
  );
}
