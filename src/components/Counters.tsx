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
      <dl className="grid grid-cols-2 gap-4 rounded-2xl bg-navy p-5 text-white sm:grid-cols-4">
        {COUNTERS.map((c) => (
          <div key={c.label.en} className="text-center">
            <dd className="text-3xl font-extrabold text-accent"><Count to={c.value} suffix={c.suffix} run={seen} /></dd>
            <dt className="mt-1 text-[11px] text-white/70">{l(c.label)}</dt>
          </div>
        ))}
      </dl>
    </div>
  );
}
