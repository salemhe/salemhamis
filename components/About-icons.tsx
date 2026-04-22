// Icon 1: Years of Experience — a timeline / growth arc
export function ExperienceIcon() {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      {/* Clock face */}
      <circle cx="48" cy="48" r="36" stroke="black" strokeWidth="3" />
      {/* Hour hand */}
      <line x1="48" y1="48" x2="48" y2="24" stroke="black" strokeWidth="3" strokeLinecap="round" />
      {/* Minute hand */}
      <line x1="48" y1="48" x2="66" y2="54" stroke="black" strokeWidth="3" strokeLinecap="round" />
      {/* Center dot */}
      <circle cx="48" cy="48" r="3" fill="black" />
      {/* Growth arrow underneath */}
      <path
        d="M18 78 Q35 62 55 68 Q70 72 78 58"
        stroke="black"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        strokeDasharray="4 3"
      />
      <polyline points="74,54 78,58 73,61" fill="none" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Icon 2: Projects Delivered — a folded document with a checkmark
export function ProjectsIcon() {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      {/* Document body */}
      <path
        d="M22 14 L62 14 L74 26 L74 82 L22 82 Z"
        stroke="black"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Folded corner */}
      <path
        d="M62 14 L62 26 L74 26"
        stroke="black"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Lines suggesting content */}
      <line x1="32" y1="42" x2="56" y2="42" stroke="black" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="32" y1="52" x2="50" y2="52" stroke="black" strokeWidth="2.5" strokeLinecap="round" />
      {/* Checkmark circle */}
      <circle cx="62" cy="68" r="14" fill="white" stroke="black" strokeWidth="3" />
      <polyline
        points="55,68 60,74 69,62"
        fill="none"
        stroke="black"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Icon 3: Satisfied Clients — two people with a handshake / star
export function ClientsIcon() {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      {/* Left person head */}
      <circle cx="30" cy="26" r="10" stroke="black" strokeWidth="3" />
      {/* Left person body */}
      <path d="M14 62 C14 46 46 46 46 62" stroke="black" strokeWidth="3" strokeLinecap="round" fill="none" />

      {/* Right person head */}
      <circle cx="66" cy="26" r="10" stroke="black" strokeWidth="3" />
      {/* Right person body */}
      <path d="M50 62 C50 46 82 46 82 62" stroke="black" strokeWidth="3" strokeLinecap="round" fill="none" />

      {/* Handshake in the middle */}
      <path
        d="M36 74 L44 68 L52 68 L60 74"
        stroke="black"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <line x1="44" y1="68" x2="52" y2="68" stroke="black" strokeWidth="3" strokeLinecap="round" />

      {/* Star above center */}
      <path
        d="M48 10 L50 16 L56 16 L51 20 L53 26 L48 22 L43 26 L45 20 L40 16 L46 16 Z"
        fill="black"
      />
    </svg>
  );
}