// The project page and homepage both model REBATE-7 in integer cents.
export function rebate(cents: number, revision: number) {
  const whole = Math.floor(cents / 10);
  if (revision === 1 && cents % 10 === 5 && whole % 2 === 0) return whole;
  return Math.floor((cents + 5) / 10);
}

export function mismatches(revision: number) {
  return Array.from({ length: 10001 }, (_, c) => c).filter(
    (c) => rebate(c, revision) !== Math.round(c / 10),
  );
}
