/** Logo, wordmark and motifs, copied from the Hi-Story app (apps/web/src/lib). Keep them in step. */

export function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="16" fill="#0B6E4F" />
      <DrumShape />
      <path
        d="M42 25a9 9 0 0 1 0 14M47 20a16 16 0 0 1 0 24"
        stroke="#fff"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** The talking drum from the logo, in the logo's own 64 by 64 grid. */
export function DrumShape() {
  return (
    <>
      <path d="M15 14C23 25 23 39 15 50H37C29 39 29 25 37 14Z" fill="#E2A93B" />
      <ellipse cx="26" cy="14" rx="11" ry="3.4" fill="#F6D68E" />
      <ellipse cx="26" cy="50" rx="11" ry="3.4" fill="#B07A1E" />
      <path
        d="M19 16.5C24 26 24 38 19 47.5M26 17.4V46.6M33 16.5C28 26 28 38 33 47.5"
        stroke="#8A5A1C"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
    </>
  );
}

export function Wordmark() {
  return (
    <span className="wordmark">
      <span>Hi</span>-Story
    </span>
  );
}

/** Original line drawings inspired by Nigerian visual traditions. Decoration only. */
const MOTIFS = {
  arewa: 'M18 18V13A5 5 0 1 0 13 18H35A5 5 0 1 0 30 13V35A5 5 0 1 0 35 30H13A5 5 0 1 0 18 35Z',
  adire:
    'M24 8a16 16 0 1 0 0 32a16 16 0 1 0 0-32M24 14a10 10 0 1 0 0 20a10 10 0 1 0 0-20M24 21a3 3 0 1 0 0 6a3 3 0 1 0 0-6M24 2v2M24 44v2M2 24h2M44 24h2M8.4 8.4l1.4 1.4M38.2 38.2l1.4 1.4M8.4 39.6l1.4-1.4M38.2 9.8l1.4-1.4',
  uli: 'M24 24A2 2 0 0 1 28 24A4 4 0 0 1 20 24A6 6 0 0 1 32 24A8 8 0 0 1 16 24A10 10 0 0 1 36 24A12 12 0 0 1 12 24A14 14 0 0 1 40 24M42 8v.01M6 40v.01M44 40v.01',
  benin:
    'M24 24C19 17 19 9 24 4C29 9 29 17 24 24ZM24 24C29 31 29 39 24 44C19 39 19 31 24 24ZM24 24C17 29 9 29 4 24C9 19 17 19 24 24ZM24 24C31 19 39 19 44 24C39 29 31 29 24 24Z',
  zanko: 'M8 42V18L6 8L13 16H35L42 8L40 18V42ZM19 42V31A5 5 0 0 1 29 31V42M14 22H34M24 22v3',
  weave: 'M24 4L44 24L24 44L4 24ZM24 14L34 24L24 34L14 24ZM24 22v4M22 24h4',
} as const;

export type MotifName = keyof typeof MOTIFS;

export function Motif({ name, className }: { name: MotifName; className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d={MOTIFS[name]} />
    </svg>
  );
}
