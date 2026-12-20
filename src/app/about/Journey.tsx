const stages = [
  ["Discover", "Develop curiosity and understand fundamental concepts."],
  ["Explore", "Experiment with tools, components and technologies."],
  ["Create", "Apply knowledge to build working projects."],
  ["Innovate", "Solve problems and develop original ideas."],
  ["Achieve", "Gain the confidence to pursue ambitious possibilities."],
];

const green = "#246447",
  orange = "#f47719",
  gold = "#ffcd65",
  mint = "#b3dbb5",
  blue = "#62b8c4",
  paper = "#fffdf6",
  ink = "#183d35";

function Sprout() {
  return (
    <>
      <path fill="#e0ebcf" stroke="none" d="M31 89Q100 62 165 89Z" />
      <path d="M38 89H162 M100 89C90 71 112 61 99 39" stroke={green} strokeWidth="5" />
      <path fill={mint} d="M97 69C63 75 51 53 49 30Q87 29 97 69Z" />
      <path fill="#61a878" d="M101 55Q108 12 152 18Q144 58 101 55Z" />
      <path d="M67 46L97 69 M100 57L133 31" />
      <path
        d="M100 89Q100 107 68 108L49 127 M80 107L71 139 M101 89L99 119L111 143 M99 117L88 130 M102 89Q111 113 137 115L152 128 M121 111L127 133 M63 113L47 111"
        stroke={green}
        strokeWidth="3.5"
      />
      {[
        [49, 127],
        [71, 139],
        [111, 143],
        [152, 128],
        [127, 133],
        [47, 111],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="4" fill={mint} />
      ))}
    </>
  );
}
function Circuit() {
  return (
    <g transform="rotate(-10 100 80)">
      <rect x="45" y="37" width="110" height="91" rx="12" fill={green} />
      <rect x="45" y="31" width="110" height="91" rx="12" fill={mint} />
      <path
        d="M53 67H77L92 82H125L141 99 M63 103H87L105 85V54L119 40 M62 48V58L87 83 M112 73H136V56"
        stroke={green}
      />
      {[
        [55, 42],
        [145, 42],
        [55, 111],
        [145, 111],
        [137, 56],
        [63, 103],
      ].map(([x, y]) => (
        <circle key={x + ":" + y} cx={x} cy={y} r="4" fill={paper} />
      ))}
      <rect x="76" y="58" width="44" height="40" rx="5" fill={ink} />
      {Array.from({ length: 5 }, (_, i) => (
        <path key={i} d={`M${82 + 8 * i} 52v8m0 36v8`} />
      ))}
      <path d="M85 70H96M85 78H107" stroke={paper} />
      <path d="M129 51V26M139 51V26" />
      <path fill={orange} d="M122 32V20a12 12 0 0 1 24 0v12Z" />
      <path d="M119 33H149M128 19L130 16" strokeWidth="4" />
    </g>
  );
}
function Code() {
  return (
    <>
      <rect x="41" y="29" width="118" height="91" rx="10" fill={blue} />
      <rect x="49" y="38" width="102" height="73" rx="5" fill={ink} />
      <path d="M50 52H150" stroke={mint} strokeWidth="1" />
      {[58, 66, 74].map((x) => (
        <circle key={x} cx={x} cy="45" r="2.6" fill={gold} stroke="none" />
      ))}
      <path d="M81 69L66 81L81 93M119 69L134 81L119 93" stroke={paper} strokeWidth="5" />
      <path d="M106 63L94 99" strokeWidth="5" stroke={orange} />
      <path d="M27 120H173Q170 133 157 133H43Q30 133 27 120Z" fill={paper} />
      <path d="M84 121H116" strokeWidth="5" />
    </>
  );
}
function Robot() {
  return (
    <>
      <path d="M80 105V121H65L59 139H141L135 121H120V105" fill={blue} />
      <rect x="37" y="70" width="126" height="29" rx="9" fill={orange} />
      <rect x="48" y="53" width="104" height="62" rx="20" fill={blue} />
      <rect x="59" y="63" width="82" height="41" rx="14" fill={paper} />
      <circle cx="79" cy="82" r="6" fill={ink} />
      <circle cx="121" cy="82" r="6" fill={ink} />
      <path d="M92 90Q100 98 108 90M92 127H108" />
      <path fill={gold} d="M92 43C91 34 82 34 82 23A18 18 0 0 1 118 23C118 34 109 34 108 43Z" />
      <path d="M93 48H107M100 42V29L94 24M100 29L106 24" />
      <path stroke={orange} strokeWidth="4" d="M72 15L63 10M72 31L61 34M128 15L137 10M128 31L139 34" />
    </>
  );
}
function Rocket() {
  return (
    <g transform="rotate(34 100 77)">
      <path d="M89 108Q70 127 100 156Q130 127 111 108Z" fill={orange} />
      <path d="M100 113Q88 126 100 141Q112 126 100 113" stroke="none" fill={gold} />
      <path d="M77 69Q46 90 59 122L89 96M123 69Q154 90 141 122L111 96" fill={orange} />
      <path fill={ink} d="M85 98H115L118 112H82Z" />
      <path fill={paper} d="M100 0Q58 40 80 102H120Q142 40 100 0Z" />
      <path d="M100 0Q85 14 78 34Q100 27 122 34Q115 14 100 0Z" fill={orange} />
      <circle cx="100" cy="59" r="16" fill={mint} />
      <circle cx="100" cy="59" r="11" fill={blue} />
      <path d="M95 57L100 53" stroke={paper} />
      <path d="M78 94H122" stroke={orange} strokeWidth="6" />
      <path d="M73 122V139M127 122V139" stroke={orange} />
    </g>
  );
}
const art = [Sprout, Circuit, Code, Robot, Rocket];
export default function Journey() {
  return (
    <ol className="mt-9 grid gap-6 md:grid-cols-5 md:gap-0">
      {stages.map(([name, description], i) => {
        const Drawing = art[i];
        return (
          <li
            key={name}
            className="relative grid grid-cols-[32%_1fr] items-center gap-4 md:block md:text-center"
          >
            <div className="relative">
              {i < 4 && (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 160"
                  className="absolute top-0 left-1/2 hidden w-full md:block"
                >
                  <path
                    d={
                      i % 2
                        ? "M0 80C58 80 65 120 100 95S151 70 200 80"
                        : "M0 80C56 114 74 36 115 65S172 83 200 80"
                    }
                    stroke="#629275"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray="4 5"
                  />
                  <path
                    d={i % 2 ? "M93 91l10 2-3 10" : "M96 53l8 7-10 5"}
                    stroke={orange}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              )}
              <svg
                viewBox="0 0 200 160"
                className="relative w-full"
                stroke={ink}
                strokeWidth="2.6"
                fill="none"
                strokeLinejoin="round"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="100" cy="80" r="72" fill={i === 4 ? "#ffeddc" : "#edf3e9"} stroke="none" />
                <path d="M32 23v14m-7-7h14m126 81v14m-7-7h14" stroke={orange} />
                <circle cx="161" cy="24" r="4" fill={gold} stroke="none" />
                <Drawing />
              </svg>
            </div>
            {i < 4 && (
              <div
                aria-hidden
                className="absolute top-full left-[16%] h-6 border-l-2 border-dotted border-brand-green md:hidden"
              />
            )}
            <div className="md:mt-4 md:px-2 lg:px-4">
              <h3 className="text-lg font-bold lg:text-xl">{name}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">{description}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
