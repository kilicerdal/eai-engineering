/** The dial reflects the same remaining time as the original countdown. */
export function PracticeWatch({seconds,total}:{seconds:number;total:number}) {
  const fraction = total > 0 ? Math.max(0,Math.min(1,seconds / total)) : 0;
  return <span className="practice-watch">
    <svg aria-hidden="true" viewBox="0 0 90 96" fill="none" stroke="currentColor">
      <path d="M41 7V4h8v3M39 3h12M65 12l4-5 4 3-4 5"/>
      <circle cx="45" cy="50" r="42" fill="#081b25"/>
      <circle cx="45" cy="50" r="35" strokeWidth="4" pathLength="60" strokeDasharray=".14 .86" opacity=".72"/>
      <circle cx="45" cy="50" r="39" strokeWidth="2" pathLength="1" strokeDasharray={`${fraction} 1`} transform="rotate(-90 45 50)"/>
      <path d="M45 14v7m0 58v7M9 50h7m58 0h7" strokeWidth="1.5"/>
    </svg>
    <span>{Math.floor(seconds / 60)}:{String(seconds%60).padStart(2,'0')}</span>
  </span>;
}
