/**
 * Séparateur en vague SVG (mission V3, §5) : courbe fluide, responsive,
 * sans image déformée. `flip` alterne le sens de la courbe entre deux sections.
 */
export function WaveDivider({ flip = false, from = '#F5F0E6', to = '#FFFFFF' }: { flip?: boolean; from?: string; to?: string }) {
  return (
    <div aria-hidden="true" className="-mt-px w-full overflow-hidden leading-[0]" style={{ backgroundColor: from }}>
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={`block h-[54px] w-full sm:h-[76px] lg:h-[96px] ${flip ? 'rotate-180' : ''}`}
        role="presentation"
      >
        <path
          d="M0,64 C240,120 420,8 720,40 C980,68 1200,120 1440,56 L1440,120 L0,120 Z"
          fill={to}
        />
        <path
          d="M0,64 C240,120 420,8 720,40 C980,68 1200,120 1440,56"
          fill="none"
          stroke="#C5A15D"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
