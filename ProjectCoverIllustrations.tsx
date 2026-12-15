export function CommenceCoverIllustration() {
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="400" fill="#111111" />
      <path d="M0 80H640M0 160H640M0 240H640M0 320H640M80 0V400M160 0V400M240 0V400M320 0V400M400 0V400M480 0V400M560 0V400" stroke="#ffffff" strokeOpacity=".07" />
      <circle cx="320" cy="200" r="116" fill="none" stroke="#d4ff00" strokeOpacity=".3" strokeWidth="2" />
      <circle cx="320" cy="200" r="76" fill="#d4ff00" />
      <circle cx="320" cy="200" r="44" fill="#111111" />
      <path d="M151 112L271 178M489 112L369 178M151 288L271 222M489 288L369 222" stroke="#ffffff" strokeOpacity=".65" strokeWidth="3" />
      <circle cx="151" cy="112" r="30" fill="#ffffff" />
      <circle cx="489" cy="112" r="30" fill="#ffffff" />
      <circle cx="151" cy="288" r="30" fill="#ffffff" />
      <circle cx="489" cy="288" r="30" fill="#ffffff" />
      <circle cx="151" cy="112" r="10" fill="#111111" />
      <circle cx="489" cy="112" r="10" fill="#111111" />
      <circle cx="151" cy="288" r="10" fill="#111111" />
      <circle cx="489" cy="288" r="10" fill="#111111" />
      <path d="M305 200h30M320 185v30" stroke="#d4ff00" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function ConcertQueenCoverIllustration() {
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="concert-queen-beam-left" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d4ff00" stopOpacity=".45" />
          <stop offset="1" stopColor="#d4ff00" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="concert-queen-beam-right" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".34" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="#111111" />
      <path d="M85 0L295 300H185L85 0Z" fill="url(#concert-queen-beam-left)" />
      <path d="M555 0L405 300H500L555 0Z" fill="url(#concert-queen-beam-right)" />
      <path d="M0 286C112 250 203 269 320 286C437 303 528 250 640 274V400H0V286Z" fill="#1b1b1b" />
      <path d="M90 284C155 258 211 258 273 283M367 283C429 258 485 258 550 284" fill="none" stroke="#d4ff00" strokeOpacity=".8" strokeWidth="3" />
      <rect x="112" y="316" width="416" height="52" rx="4" fill="#f5f5f5" />
      <path d="M164 316V368M216 316V368M268 316V368M320 316V368M372 316V368M424 316V368M476 316V368" stroke="#111111" strokeOpacity=".35" />
      <path d="M145 316V344H180V316M197 316V344H232V316M249 316V344H284V316M353 316V344H388V316M405 316V344H440V316M457 316V344H492V316" fill="#111111" />
      <circle cx="320" cy="194" r="16" fill="#d4ff00" />
      <path d="M320 132V112M320 256V236M258 194H238M402 194H382M276 150L262 136M378 238L364 224M364 150L378 136M262 252L276 238" stroke="#d4ff00" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
