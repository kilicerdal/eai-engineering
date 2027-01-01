// The register lines and stippling are shared across the four ink drawings.
export function DirectoryDrawing({ scene }: { scene: "sky" | "inquiry" | "award" | "book" }) {
  return <svg aria-hidden="true" viewBox="0 0 110 60" fill="none" width="110" height="60"
    stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 53h100M10 56h63m7 0h9" opacity=".4" strokeWidth=".8"/>
    {scene === "sky" && <>
      <path fill="#c69d5d" d="M9 35 54 13l4 9-46 18zM41 16 73 2l7 16-33 11z"/>
      <path d="m37 18 6 13 5-2-6-14zM12 32l4 8-5 2-4-8zM49 15l19-8m-17 12 12-5M74 5q9 4 5 12M49 34 34 53m20-19 20 19M52 35v18m-10-9h22"/>
      <circle cx="52" cy="30" r="5" fill="#f8e9c9"/><circle cx="52" cy="30" r="1.6" fill="currentColor"/>
      <path strokeWidth=".9" d="m17 5 1.4 6L24 12l-5.6 1.1-1.4 6-1.4-6L10 12l5.6-1zM89 25v9m-4.5-4.5h9M29 14h3m-1.5-1.5v3M96 5h6m-3-3v6M5 47q13-4 21-1m50-5q13 1 24 6"/>
    </>}
    {scene === "inquiry" && <>
      <path fill="#ecd4a2" d="m7 33 39-9 34 18-44 9z"/>
      <path d="m7 33-.2 5 29 15 44-9v-2M18 34l28-6m-22 9 14-3m-8 6 13-3m-9 6 11-2"/>
      <g transform="rotate(33 59 21)">
        <path fill="#dda664" d="M39 19h-5v7h5m38-7h6v7h-6zm5-1h26v9H82z"/>
        <circle cx="58" cy="22" r="20" fill="#efd59d"/><circle cx="58" cy="22" r="16" fill="#f9efdb"/>
        <path d="M46 20q2-10 12-10M87 21h17m-18 3h15" strokeWidth=".85"/>
        <path d="m49 29 6-7 6 2 6-10" stroke="#335e61" strokeWidth="2"/>
      </g>
    </>}
    {scene === "award" && <>
      <path fill="#e6bd7e" d="m44 33-6 19 9-4 5 5 3-12 6 12 4-6 9 4-8-19z"/>
      <circle cx="55" cy="21" r="20" fill="#f1d59b"/><circle cx="55" cy="21" r="16.4"/>
      <circle cx="55" cy="21" r="14" strokeDasharray=".35 2.1"/>
      <path fill="#b78037" d="m55 10 2.6 8 8 .4-6.5 5 2.3 8L55 26l-6.5 5.4 2.4-8-6.5-5 8-.4z"/>
      {[false,true].map(mirror=><g key={String(mirror)} transform={mirror ? "translate(110) scale(-1 1)" : undefined}>
        <path d="M34 49Q17 36 21 15"/>
        <path fill="#bfad77" d="M21 23q-8-9 0-16 2 7 0 16M21 31q-8-3-10-10 7 2 10 10m4 8q-9-1-12-6 7-1 12 6m4 6q-8 4-13-1 8-2 13 1M21 28q0-7 8-12-1 9-8 12m3 8q0-8 6-11 0 7-6 11m6 7q-1-7 4-10 1 5-4 10"/>
      </g>)}
    </>}
    {scene === "book" && <>
      <path fill="#c99b68" d="M6 17q26-5 47 4 22-9 47-4l5 33Q77 46 53 53 27 46 2 50z"/>
      <path fill="#fff1d5" d="M9 11Q31 6 53 17 76 6 97 11l4 35q-26-5-48 4-23-9-48-4z"/>
      <path d="M53 17v33M12 8q21-5 41 9Q77 3 94 8M16 18q18-3 30 3M15 22q18-3 31 3m-31 1q18-3 31 3m-31 1q18-3 31 3m-32 1q12-2 19 0m27-12q14-7 30-4m-30 8q14-7 30-4m-30 8q14-7 30-4m-30 8q14-7 30-4" strokeWidth=".9"/>
      <path fill="#4f7770" stroke="#254a46" d="M74 10q5-2 10-1l3 32-6-5-5 6z"/>
    </>}
  </svg>;
}
