import { useEffect, useState } from 'react';
import { useInView } from '../hooks/useInView';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useI18n } from '../i18n';
import { COUNTERS } from '../config/content';

function Count({ to, suffix, run }: { to: number; suffix: string; run: boolean }) {
  const reduced = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (reduced) { setN(to); return; }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1400);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to, reduced]);
  return <>{n}{suffix}</>;
}

export default function Counters() {
  const { l } = useI18n();
  const [ref, inView] = useInView<HTMLDivElement>('0px');
  const [seen, setSeen] = useState(false);
  useEffect(() => { if (inView) setSeen(true); }, [inView]);
  return (
    <div ref={ref}>
      <dl className="grid grid-cols-3 gap-2 rounded-2xl bg-navy p-4 text-white shadow-soft sm:gap-4 sm:p-5">
        {COUNTERS.map((c) => (
          <div key={c.label.en} className="text-center">
            <dd className="text-2xl font-extrabold text-accent sm:text-3xl"><Count to={c.value} suffix={c.suffix} run={seen} /></dd>
            <dt className="mt-1 text-[10px] leading-tight text-white/75 sm:text-xs">{l(c.label)}</dt>
          </div>
        ))}
      </dl>
    </div>
  );
}
