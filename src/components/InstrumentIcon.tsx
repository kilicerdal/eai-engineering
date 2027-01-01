// Two weights echo the inked outlines and scribed detail of the optical bench.
const marks = {
  compass: [
    "M29 16a13 13 0 1 1-26 0 13 13 0 0 1 26 0ZM23 9l-4 10-10 4 4-10z",
    "M9 23 23 9M16 3v4m0 18v4M3 16h4m18 0h4",
  ],
  book: [
    "M2 5q8-1 14 3 6-4 14-3v20q-8-1-14 3-6-4-14-3zM16 8v20",
    "M6 9q4 0 7 2m-7 2q4 0 7 2m-7 2q4 0 7 2M19 11q3-2 7-2m-7 6q3-2 7-2m-7 6q3-2 7-2",
  ],
  gallery: [
    "M2 5h28v22H2zM5 8h22v16H5zM5 21l7-8 9 11m-3-4 4-4 5 6",
    "M23 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM2 5l3 3m22 0 3-3M2 27l3-3m22 0 3 3",
  ],
  medal: [
    "M25 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM10 19 7 30l9-5 9 5-3-11",
    "M22 12a6 6 0 1 1-12 0 6 6 0 0 1 12 0ZM13 21l-1 6m7-6 1 6",
  ],
  study: [
    "M1 12 16 4l15 8-15 7zM7 15v8q9 6 18 0v-8m4-2v10",
    "M6 12l10-5 10 5-10 4zM10 22q6 3 12 0",
  ],
  bookmark: [
    "M7 3h18v26l-9-6-9 6z",
    "M10 6h12v17l-6-4-6 4z",
  ],
  stopwatch: [
    "M28 18a12 12 0 1 1-24 0 12 12 0 0 1 24 0ZM13 2h6v2h-6zM16 4v2m9 4 3-3m-2-2 4 4M16 18l6-6",
    "M16 9v2m0 14v2m-7-9H7m18 0h-2M10 12l1 1m10 10 1 1M10 24l1-1m7-5a2 2 0 1 1-4 0 2 2 0 0 1 4 0",
  ],
  voice: [
    "M3 5h26v19H14l-7 5v-5H3z",
    "M7 13v3m3-6v9m3-7v5m3-9v13m3-10v7m3-8v9m3-6v3",
  ],
  prism: [
    "M16 3 30 24H2zM2 24l14 5 14-5M16 3v26",
    "M5 23 16 8l10 15m-18 0 8-10 7 10m-12 0 5-5 4 5",
  ],
  dividers: [
    "M19 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM16 2v2m-2 5L5 29 16 13l11 16-9-20M2 14Q16 26 30 14",
    "M3 17Q16 28 29 17M16 18v6M4 29h24",
  ],
  linkage: [
    "M21 16a9.5 9.5 0 1 0-19 0 9.5 9.5 0 1 0 19 0ZM30 16a9.5 9.5 0 1 0-19 0 9.5 9.5 0 1 0 19 0Z",
    "M12 13l4-4m-5 9 8-8m-7 12 9-9m-6 10 5-5M4 16h4m16 0h4",
  ],
  folio: [
    "M6 3h14l6 6v20H6zM20 3v7h6M3 6v20M10 14h12m-12 4h12m-12 4h7",
    "M10 7h6m-6 2h4m8 17 2-2m-6 2 6-6",
  ],
};

const accents: Partial<Record<keyof typeof marks, string>> = {
  compass: "M23 9l-4 10-6-6z",
  voice: "M15 8h2v13h-2zM10 10h2v9h-2zM20 11h2v7h-2z",
  study: "M6 12l10-5 10 5-10 4z",
  bookmark: "M7 23l9-6 9 6v6l-9-6-9 6z",
};

export default function InstrumentIcon({mark, ink=false}: {mark: keyof typeof marks; ink?: boolean}) {
  const [outline,detail] = marks[mark];
  return <svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" stroke="currentColor" fill="none" strokeLinejoin="round" strokeLinecap="round">
    <path d={outline} strokeWidth="1.55"/>
    <path d={detail} strokeWidth="1.1"/>
    {ink && accents[mark] && <path d={accents[mark]} stroke="none" fill="currentColor"/>}
  </svg>;
}
