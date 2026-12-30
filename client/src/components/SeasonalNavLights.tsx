const bulbs = [
  [12, 25],
  [24, 12],
  [38, 8],
  [52, 8],
  [66, 8],
  [80, 12],
  [91, 25],
  [94, 50],
  [91, 75],
  [80, 88],
  [66, 92],
  [52, 92],
  [38, 92],
  [24, 88],
  [12, 75],
  [8, 50],
];

function isChristmasSeason(date: Date): boolean {
  const month = date.getMonth();
  const day = date.getDate();

  return (month === 11 && day >= 1) || (month === 0 && day <= 5);
}

export function SeasonalNavLights(): JSX.Element | null {
  if (!isChristmasSeason(new Date())) {
    return null;
  }

  return (
    <svg
      aria-hidden="true"
      className="seasonal-nav-lights"
      preserveAspectRatio="none"
      viewBox="0 0 100 100"
    >
      <path
        className="seasonal-nav-lights__wire"
        d="M12 25 Q12 8 25 10 Q50 5 75 10 Q91 12 91 25 L94 50 Q91 75 78 90 Q50 96 22 90 Q8 75 8 50 Z"
      />
      {bulbs.map(([x, y], index) => (
        <circle
          className="seasonal-nav-lights__bulb"
          cx={x}
          cy={y}
          key={`${x}-${y}`}
          r="2.2"
          style={{ animationDelay: `${(index % 4) * -0.5}s` }}
        />
      ))}
    </svg>
  );
}
