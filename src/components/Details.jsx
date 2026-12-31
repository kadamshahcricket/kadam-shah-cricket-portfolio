const paths = {
  arrowDiagonal: "M5 19 19 5M6 5h13v13",
  arrowDown: "M12 3v18m-8-8 8 8 8-8",
  arrowUp: "M12 21V3m-8 8 8-8 8 8",
  arrowRight: "M3 12h18m-8-8 8 8-8 8",
  arrowLeft: "M21 12H3m8-8-8 8 8 8",
  arrowExpand: "M4 20 20 4M12 4h8v8M4 12v8h8",
  people:
    "M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M16 4a3 3 0 0 1 0 6m2 4q4 1 4 6",
  target: "M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 9-9m-4 0v4h4",
  video: "M3 6h12v12H3zM15 10l6-4v12l-6-4",
  plan: "M8 5H4v17h16V5h-4M8 2h8v5H8zM8 12h8m-8 5h5",
  shirt: "M8 3q4 6 8 0l6 3-2 6-3-1v10H7V11l-3 1-2-6z",
  link: "M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2m3 6a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2",
  screen: "M2 4h20v13H2zM12 17v4m-5 0h10",
  book: "M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15",
  pin: "M12 22C9 19 4 14 4 10a8 8 0 1 1 16 0c0 4-5 9-8 12M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  world:
    "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20",
  message: "M3 4h18v13H9l-6 4zM7 9h10m-10 4h6",
  mail: "M2 5h20v14H2zM2 6l10 7L22 6",
  phone: "M3 3h5l2 5-3 2q2 5 7 7l2-3 5 2v5C12 23 1 12 3 3z",
  calendar: "M3 5h18v16H3zM7 2v6m10-6v6M3 10h18m-13 5 3 3 5-5",
  check: "M12 2l9 4v5q0 7-9 11-9-4-9-11V6zM8 12l3 3 5-6",
  heart: "M12 21 3 12C-2 4 7 0 12 7c5-7 14-3 9 5z",
  pulse: "M2 12h5l3-9 4 18 3-9h5",
  ball: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M5 5q10 0 14 14M4 8q9 0 12 13",
  bat: "m3 17 12-12 4 4L7 21zM17 7l5-5",
  case: "M2 7h20v14H2zM8 7V3h8v4M2 13h20m-10-2v4",
  award:
    "M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0M7 14l-1 8 6-3 6 3-1-8M9 9l2 2 4-4",
  chart: "M3 3v18h18M7 16l5-6 3 3 6-8",
  repeat:
    "M3 11a9 9 0 0 1 16-5l2 2m0-5v5h-5M21 13a9 9 0 0 1-16 5l-2-2m0 5v-5h5",
};
export function Icon({ name }) {
  return (
    <svg
      className={name.startsWith("arrow") ? "direction" : "symbol"}
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="22"
      height="22"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <path d={paths[name]} />
    </svg>
  );
}
export function Facts({ items, className, label }) {
  return (
    <dl className={className} aria-label={label}>
      {items.map(([icon, term, value]) => (
        <div key={term}>
          <dt>
            <Icon name={icon} />
            {term}
          </dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
export function Highlights({ items, className = "" }) {
  return (
    <ul className={"highlights " + className}>
      {items.map(([icon, text]) => (
        <li key={text}>
          <Icon name={icon} />
          {text}
        </li>
      ))}
    </ul>
  );
}
