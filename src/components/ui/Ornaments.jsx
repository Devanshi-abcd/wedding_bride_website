/** Scalloped Rajasthani arch, drawn once and reused as clip, frame and card. 400 × 500 units. */
export const ARCH_PATH =
  'M0 500V178C2 146 14 122 37 116C36 86 50 66 78 65C90 44 112 38 132 45C142 24 186 22 200 0C214 22 258 24 268 45C288 38 310 44 322 65C350 66 364 86 363 116C386 122 398 146 400 178V500Z';

/** Registers the arch as a CSS clip-path: `clip-path: url(#arch-clip)`. */
export function ArchClip() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <clipPath id="arch-clip" clipPathUnits="objectBoundingBox">
        <path d={ARCH_PATH} transform="scale(0.0025 0.002)" />
      </clipPath>
    </svg>
  );
}

/** Two gold keylines following the arch. */
export function ArchOutline({ className = '' }) {
  return (
    <svg viewBox="-12 -14 424 526" className={className} fill="none" aria-hidden="true">
      <path d={ARCH_PATH} stroke="#A88750" strokeWidth="1.6" />
      <path d={ARCH_PATH} stroke="#C9AE7C" strokeWidth="1" transform="translate(-9 -11) scale(1.045 1.044)" />
    </svg>
  );
}

/** The same arch as a frame that grows with its content: arch on top, straight sides below. */
export function TallArchFrame() {
  const open = ARCH_PATH.replace(/Z$/, '');
  return (
    <div className="tall-arch" aria-hidden="true">
      <svg viewBox="-12 -14 424 440" fill="none">
        <path d={open} stroke="#A88750" vectorEffect="non-scaling-stroke" />
        <path d={open} stroke="#C9AE7C" vectorEffect="non-scaling-stroke" transform="translate(-9 -11) scale(1.045 1.044)" />
      </svg>
      <div />
    </div>
  );
}

export function Lotus({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 48 30" className={className} fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" aria-hidden="true" {...rest}>
      <path d="M24 2C18.500 8 18 17 24 25C30 17 29.500 8 24 2Z" />
      <path d="M17.800 7C13 7.500 11 9 11 9C11 17 15.500 23 24 25C32.500 23 37 17 37 9C37 9 35 7.500 30.200 7" />
      <path d="M11 13C6 12.500 2 15 2 15C5.500 22 14 26 24 25C34 26 42.500 22 46 15C46 15 42 12.500 37 13" />
      <path d="M24 25V29" />
    </svg>
  );
}

export function Divider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-4 text-gold ${className}`} aria-hidden="true">
      <span className="rule-l" />
      <Lotus className="w-9" />
      <span className="rule-r" />
    </div>
  );
}

export function SectionHeading({ children, id }) {
  return (
    <div className="px-6 text-center">
      <Divider />
      <h2 id={id} className="mt-5 font-serif text-[clamp(2.4rem,9vw,4.25rem)] leading-[1.05] text-olive">
        {children}
      </h2>
    </div>
  );
}
