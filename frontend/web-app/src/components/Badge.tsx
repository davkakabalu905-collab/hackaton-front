import type { ReactNode } from 'react';

type Tone = 'neutral' | 'gold' | 'green' | 'muted' | 'danger';

const TONES: Record<Tone, string> = {
  neutral: 'border-sable bg-white text-vert',
  gold: 'border-or/40 bg-or/10 text-[#7A6528]',
  green: 'border-vert2/30 bg-vert2/10 text-vert2',
  muted: 'border-sable bg-sable/40 text-charbon/70',
  danger: 'border-[#7A2E27]/30 bg-[#7A2E27]/10 text-[#7A2E27]',
};

export function Badge({ children, tone = 'neutral' }: { children: ReactNode; tone?: Tone }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11.5px] font-semibold ${TONES[tone]}`}>
      {children}
    </span>
  );
}
