import { Icon } from "./Details";
const links = [
  "https://www.linkedin.com/in/kadamshahh/",
  "https://www.facebook.com/kadamshah24",
  "https://www.facebook.com/kadamshah6390/",
  "https://www.instagram.com/kadam_shah/",
  "https://www.youtube.com/@kadamshah",
  "https://www.facebook.com/SportsGoodsST/",
  "https://www.instagram.com/khelxisports/",
  "https://www.facebook.com/profile.php?id=61590624982428",
  "https://khelxi.com/",
];
const names = [
  "LinkedIn",
  "Facebook profile",
  "Facebook page",
  "Instagram",
  "YouTube",
  "Sportsgood on Facebook",
  "Instagram",
  "Facebook",
  "KhelXI Sports",
];
export default function Social({ ids, descriptions, iconsOnly = false }) {
  return (
    <div className={descriptions ? "profiles" : "social"}>
      {ids.map((i) => {
        const link = (
          <a
            aria-describedby={descriptions ? "purpose-" + i : undefined}
            aria-label={
              (iconsOnly ? "Kadam Shah on " : "") +
              names[i] +
              " (opens in new tab)"
            }
            key={i}
            href={links[i]}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="currentColor"
            >
              {[1, 2, 5, 7].includes(i) ? (
                <path d="M14 23V13h3l.6-4H14V7c0-2 1-2 4-2V1C11 0 10 3 10 7v2H7v4h3v10Z" />
              ) : i === 4 ? (
                <path
                  fillRule="evenodd"
                  d="M1 6Q2 3 12 3T23 6V18Q22 21 12 21T1 18ZM10 8V16L17 12Z"
                />
              ) : i === 3 || i === 6 ? (
                <g fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="6" />
                  <circle cx="12" cy="12" r="4.5" />
                  <circle cx="18" cy="6" r=".6" />
                </g>
              ) : (
                <path
                  d={
                    i
                      ? "M4 18L16 6H7V4H20V17H18V8L6 20Z"
                      : "M3 3H7V7H3ZM3 9H7V21H3ZM10 9H14V11Q21 5 22 14V21H18V14Q16 10 14 14V21H10Z"
                  }
                />
              )}
            </svg>
            {!iconsOnly && names[i]}
            {descriptions && <Icon name="arrowDiagonal" />}
          </a>
        );
        return descriptions ? (
          <div key={i}>
            {link}
            <p id={"purpose-" + i}>{descriptions[i]}</p>
          </div>
        ) : (
          link
        );
      })}
    </div>
  );
}
