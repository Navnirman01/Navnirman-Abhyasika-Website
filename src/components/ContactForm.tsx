import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { WhatsAppIcon } from './Icons';
import { useI18n } from '../i18n';
import { SITE } from '../config/siteConfig';
import { BRANCH_OPTIONS, INTEREST_OPTIONS, contactSchema, type ContactValues } from '../lib/validation';
import { telHref, waLink } from '../lib/links';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function ContactForm() {
  const { t } = useI18n();
  const loc = useLocation();
  const started = useRef(Date.now());
  const [status, setStatus] = useState<Status>('idle');
  const [sent, setSent] = useState<ContactValues | null>(null);
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', mobile: '', email: '', branch: 'Shakha 2', interest: 'Seat booking', message: '', website: '' },
  });

  useEffect(() => {
    const i = new URLSearchParams(loc.search).get('interest');
    if (i && (INTEREST_OPTIONS as readonly string[]).includes(i)) setValue('interest', i as ContactValues['interest']);
  }, [loc.search, setValue]);

  const err = (k: keyof ContactValues) => {
    const m = errors[k]?.message;
    return m ? t(`form.errors.${m}`) : null;
  };

  const onSubmit = async (v: ContactValues) => {
    setSent(v);
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...v, elapsedMs: Date.now() - started.current, page: window.location.href }),
      });
      if (!res.ok) throw new Error('bad');
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const buildWaMessage = (v: ContactValues | null) =>
    v
      ? `नमस्कार! मी ${v.name} (${v.mobile}). मला ${v.branch} - ${v.interest} बद्दल माहिती हवी आहे.${v.message ? ` ${v.message}` : ''}`.trim()
      : undefined;

  if (status === 'success' && sent) {
    return (
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="card p-8 text-center" role="status">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.15 }}><CheckCircle2 className="mx-auto text-leaf" size={64} aria-hidden="true" /></motion.div>
        <p className="mt-4 text-xl font-bold">{t('form.success')}</p>
        <a href={waLink(buildWaMessage(sent))} target="_blank" rel="noopener noreferrer" className="btn-green mt-6"><WhatsAppIcon width={16} height={16} />{t('form.continueWa')}</a>
      </motion.div>
    );
  }

  const label = 'mb-1 block text-sm font-semibold';
  const errCls = 'mt-1 text-xs text-red-600';
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="card space-y-4 p-6 sm:p-8" aria-label="Enquiry form">
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>Website<input type="text" tabIndex={-1} autoComplete="off" {...register('website')} /></label>
      </div>
      <div>
        <label htmlFor="name" className={label}>{t('form.name')} *</label>
        <input id="name" className="input" autoComplete="name" maxLength={80} {...register('name')} aria-invalid={!!errors.name} />
        {err('name') && <p className={errCls}>{err('name')}</p>}
      </div>
      <div>
        <label htmlFor="mobile" className={label}>{t('form.mobile')} *</label>
        <div className="flex">
          <span className="flex items-center rounded-l-xl border border-r-0 border-navy/15 bg-mist px-3 text-sm font-semibold">+91</span>
          <input id="mobile" type="tel" inputMode="numeric" maxLength={10} autoComplete="tel-national" className="input rounded-l-none" {...register('mobile')} aria-invalid={!!errors.mobile} />
        </div>
        {err('mobile') && <p className={errCls}>{err('mobile')}</p>}
      </div>
      <div>
        <label htmlFor="email" className={label}>{t('form.email')}</label>
        <input id="email" type="email" maxLength={120} autoComplete="email" className="input" {...register('email')} aria-invalid={!!errors.email} />
        {err('email') && <p className={errCls}>{err('email')}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="branch" className={label}>{t('form.branch')}</label>
          <select id="branch" className="input" {...register('branch')}>{BRANCH_OPTIONS.map((b) => <option key={b}>{b}</option>)}</select>
        </div>
        <div>
          <label htmlFor="interest" className={label}>{t('form.interest')} *</label>
          <select id="interest" className="input" {...register('interest')}>{INTEREST_OPTIONS.map((b) => <option key={b}>{b}</option>)}</select>
        </div>
      </div>
      <div>
        <label htmlFor="message" className={label}>{t('form.message')}</label>
        <textarea id="message" rows={4} maxLength={800} className="input" {...register('message')} />
        {err('message') && <p className={errCls}>{err('message')}</p>}
      </div>
      <div>
        <label className="flex min-h-[44px] items-start gap-3 text-sm">
          <input type="checkbox" className="mt-1 h-5 w-5 accent-[#3767C8]" {...register('consent')} />
          <span>{t('form.consent')} *</span>
        </label>
        {err('consent') && <p className={errCls}>{err('consent')}</p>}
      </div>
      {status === 'error' && (
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-800" role="alert">
          <p className="font-semibold">{t('form.error')}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a href={telHref} className="btn-blue"><Phone size={16} aria-hidden="true" />{t('form.callInstead')} {SITE.phoneDisplay}</a>
            <a href={waLink(buildWaMessage(sent))} target="_blank" rel="noopener noreferrer" className="btn-green"><WhatsAppIcon width={16} height={16} />{t('form.waInstead')}</a>
          </div>
        </div>
      )}
      <button type="submit" disabled={status === 'sending'} className="btn-accent w-full py-3 text-base disabled:opacity-60">
        {status === 'sending' ? (<><Loader2 className="animate-spin" size={18} aria-hidden="true" />{t('form.sending')}</>) : t('form.submit')}
      </button>
    </form>
  );
}
