// Decorative artwork. All simulation values are also provided as text.
export function StreetScene({ daylight, on }: { daylight: number; on: boolean }) {
  const day = daylight / 100;
  const night = Math.max(0, 1 - day * 2);
  return (
    <svg viewBox="0 0 600 314" className="w-full rounded-xl" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#52b5eb" />
          <stop offset=".8" stopColor="#ffefcb" />
        </linearGradient>
        <linearGradient id="twilight" x2="0" y2="1">
          <stop stopColor="#101b44" />
          <stop offset=".75" stopColor="#6f668d" />
        </linearGradient>
        <linearGradient id="beam" x2="0" y2="1">
          <stop stopColor="#fff8ad" stopOpacity=".92" />
          <stop offset="1" stopColor="#ffdf74" stopOpacity=".24" />
        </linearGradient>
        <radialGradient id="glow">
          <stop stopColor="#fffcc1" />
          <stop offset="1" stopColor="#ffd363" stopOpacity="0" />
        </radialGradient>
        <g id="tree">
          <path d="M0 0v-71" stroke="#683f31" strokeWidth="8" />
          <path d="M-25-38Q-34-52-14-92Q0-127 14-92Q34-52 25-38Q0-21-25-38" fill="#276a56" />
          <path d="M0-107Q-13-85-8-64Q-6-38-24-39Q-37-58-10-100Z" fill="#67a860" />
          <path d="M0-25v-47m0 30-13-11M0-52l11-12" stroke="#173e37" strokeWidth="4" fill="none" />
        </g>
        <g id="house">
          <path fill="currentColor" d="M0 0v-75l52-39 52 39V0Z" />
          <path fill="#a04931" d="M72-83v-32h14v39" />
          <path d="M-7-70l59-46 60 46" fill="none" stroke="#95402c" strokeWidth="10" strokeLinejoin="round" />
          <path d="M40 0v-40h23V0" fill="#29505a" />
          {[10, 70, 40].map((x, i) => (
            <g key={x} transform={`translate(${x} ${i === 2 ? -83 : -54})`}>
              <rect
                width="23"
                height="26"
                rx="2"
                fill={daylight < 45 ? "#ffda80" : "#518399"}
                stroke="#fff0d4"
                strokeWidth="3"
              />
              <path d="M12 0v26M0 13h23" stroke="#fff0d4" strokeWidth="2" />
            </g>
          ))}
        </g>
      </defs>
      <rect width="600" height="314" fill="url(#sky)" />
      <rect width="600" height="314" fill="url(#twilight)" opacity={1 - day} />
      <g opacity={night}>
        {Array.from({ length: 38 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 137) % 589}
            cy={8 + ((i * i * 31) % 125)}
            r={i % 3 === 1 ? 1.8 : 1}
            fill="white"
          />
        ))}
        <path d="M483 35a29 29 0 1 0 35 35 30 30 0 0 1-35-35" fill="#ffface" />
      </g>
      <g opacity={Math.max(0, (day - 0.22) * 2)} transform={`translate(${68 + day * 95} ${194 - day * 149})`}>
        <circle r="49" fill="#fff9cf" opacity=".24" />
        <circle r="34" fill="#fff2b1" />
      </g>
      <path
        d="M-5 88q6-19 30-15q15-45 49-9q30-2 32 24ZM358 63q0-20 26-16q14-36 44-4q18-3 23 20Z"
        fill="white"
        opacity={day * 0.75}
      />
      <g style={{ filter: `brightness(${0.36 + day * 0.72})` }}>
        <path fill="#618d8e" d="M0 152Q84 74 189 155T369 147T600 130V250H0" />
        <path fill="#438073" d="M0 138Q154 201 266 140T483 155L600 119V245H0" />
        <path fill="#8eaf61" d="M0 201H600V250H0Z" />
        <use href="#house" transform="translate(40 219) scale(.89)" color="#ffcd88" />
        <use href="#house" transform="translate(145 218) scale(.67)" color="#fff1d9" />
        <use href="#house" transform="translate(443 219)" color="#fad4ad" />
        {[
          [17, 228, 1.32],
          [133, 226, 0.66],
          [235, 220, 0.83],
          [410, 226, 1],
          [576, 224, 1.36],
        ].map(([x, y, k]) => (
          <use href="#tree" key={x} transform={`translate(${x} ${y}) scale(${k})`} />
        ))}
        <path fill="#566376" d="M0 238H600V314H0Z" />
        <path stroke="#f5e0bd" strokeWidth="12" d="M0 235H600" />
        <path stroke="#fff4cd" strokeWidth="5" strokeDasharray="48 33" d="M0 282H600" />
      </g>
      <path d="M279 238V86Q279 58 305 58H344" fill="none" stroke="#1c353f" strokeWidth="13" />
      <path d="M276 233V87Q276 56 305 56H337" stroke="#76979a" strokeWidth="3" fill="none" />
      <path d="M265 243h28l-4-45h-20Z" fill="#213944" />
      <path d="M325 78h68q-3-29-49-26Z" fill="#213944" />
      {on && (
        <>
          <path fill="url(#beam)" d="M333 80h54l96 192q-112 31-245 0Z" />
          <ellipse cx="359" cy="272" rx="144" ry="29" fill="url(#glow)" />
          <circle cx="359" cy="87" r="85" fill="url(#glow)" />
        </>
      )}
      <rect x="326" y="76" width="66" height="9" rx="4" fill={on ? "#ffffce" : "#c2d4d1"} />
    </svg>
  );
}
