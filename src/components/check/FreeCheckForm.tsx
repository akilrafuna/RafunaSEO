// Free-check request. Nothing is stored or sent by the site: on submit it prepares a message
// and the visitor sends it themselves on WhatsApp or by email.
import { useEffect, useId, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ToggleGroup, ToggleGroupItem } from '../alkamanas/toggle-group';

type Copy = {
  business: string; city: string; maps: string; mapsHint: string; name: string; phone: string; topics: string;
  topicMaps: string; topicSearch: string; topicAi: string; topicWeb: string; note: string; optional: string;
  submit: string; ready: string; readyText: string; sendWa: string; sendMail: string; edit: string;
  errBusiness: string; errCity: string; errName: string; errPhone: string; privacy: string; msgIntro: string;
};
type Props = { copy: Copy; whatsapp: string; email: string };
type Fields = { business: string; city: string; maps: string; name: string; phone: string; note: string };

const field = 'h-12 rounded-none border-[1.5px] border-[var(--color-ink)] bg-[var(--color-film-hi)] px-3 text-base md:text-base';

export default function FreeCheckForm({ copy, whatsapp, email }: Props) {
  const id = useId();
  const [f, setF] = useState<Fields>({ business: '', city: '', maps: '', name: '', phone: '', note: '' });
  const [topics, setTopics] = useState<string[]>([copy.topicMaps]);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [message, setMessage] = useState<string | null>(null);
  // Until React is running the button stays disabled, so an early tap can never submit the plain HTML form
  // (which would put the visitor's details in the URL).
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
    try { const n = sessionStorage.getItem('rs-name'); if (n) setF((p) => (p.business ? p : { ...p, business: n })); } catch { /* private mode */ }
  }, []);

  const up = (k: keyof Fields) => (e: { target: { value: string } }) => setF((p) => ({ ...p, [k]: e.target.value }));

  function submit(e: { preventDefault(): void }) {
    e.preventDefault();
    const err: Partial<Record<keyof Fields, string>> = {};
    if (!f.business.trim()) err.business = copy.errBusiness;
    if (!f.city.trim()) err.city = copy.errCity;
    if (!f.name.trim()) err.name = copy.errName;
    if (f.phone.replace(/\D/g, '').length < 6) err.phone = copy.errPhone;
    setErrors(err);
    const first = Object.keys(err)[0];
    if (first) {
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    const lines = [
      copy.msgIntro,
      `${copy.business}: ${f.business.trim()}`,
      `${copy.city}: ${f.city.trim()}`,
      f.maps.trim() && `${copy.maps}: ${f.maps.trim()}`,
      `${copy.name}: ${f.name.trim()}`,
      `${copy.phone}: ${f.phone.trim()}`,
      topics.length > 0 && `${copy.topics} ${topics.join(', ')}`,
      f.note.trim() && `${copy.note} ${f.note.trim()}`,
    ].filter(Boolean);
    setMessage(lines.join('\n'));
  }

  if (message) {
    return (
      <div className="fc-ready" role="status">
        <p className="fc-ready-h">{copy.ready}</p>
        <p className="fc-ready-t">{copy.readyText}</p>
        <pre className="fc-preview">{message}</pre>
        <div className="fc-send">
          <a className="btn btn-ink" href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`}>{copy.sendWa}</a>
          <a className="btn" href={`mailto:${email}?subject=${encodeURIComponent(copy.msgIntro)}&body=${encodeURIComponent(message)}`}>{copy.sendMail}</a>
        </div>
        <button type="button" className="fc-edit" onClick={() => setMessage(null)}>{copy.edit}</button>
      </div>
    );
  }

  const text = (k: keyof Fields, label: string, opts: { auto?: string; type?: string; inputMode?: 'tel' | 'url' | 'text'; hint?: string; optional?: boolean } = {}) => (
    <div className="fc-field">
      <Label htmlFor={`${id}-${k}`} className="fc-label">
        {label} {opts.optional && <span className="fc-opt">({copy.optional})</span>}
      </Label>
      <Input
        id={`${id}-${k}`}
        name={k}
        spellCheck={k === 'maps' || k === 'phone' ? false : undefined}
        type={opts.type ?? 'text'}
        inputMode={opts.inputMode}
        autoComplete={opts.auto}
        value={f[k]}
        onChange={up(k)}
        aria-invalid={errors[k] ? true : undefined}
        aria-describedby={errors[k] ? `${id}-${k}-err` : opts.hint ? `${id}-${k}-hint` : undefined}
        className={field}
      />
      {opts.hint && !errors[k] && <p id={`${id}-${k}-hint`} className="fc-hint">{opts.hint}</p>}
      {errors[k] && <p id={`${id}-${k}-err`} className="fc-err">{errors[k]}</p>}
    </div>
  );

  return (
    <form className="fc" onSubmit={submit} noValidate action="#" method="post">
      {text('business', copy.business, { auto: 'organization' })}
      {text('city', copy.city, { auto: 'address-level2' })}
      {text('maps', copy.maps, { type: 'url', inputMode: 'url', auto: 'off', hint: copy.mapsHint, optional: true })}
      {text('name', copy.name, { auto: 'name' })}
      {text('phone', copy.phone, { type: 'tel', inputMode: 'tel', auto: 'tel' })}
      <fieldset className="fc-field fc-topics">
        <legend className="fc-label">{copy.topics}</legend>
        <ToggleGroup type="multiple" value={topics} onValueChange={(v) => setTopics(v as string[])} aria-label={copy.topics}>
          {[copy.topicMaps, copy.topicSearch, copy.topicAi, copy.topicWeb].map((tp) => (
            <ToggleGroupItem key={tp} value={tp}>{tp}</ToggleGroupItem>
          ))}
        </ToggleGroup>
      </fieldset>
      <div className="fc-field">
        <Label htmlFor={`${id}-note`} className="fc-label">{copy.note} <span className="fc-opt">({copy.optional})</span></Label>
        <Textarea id={`${id}-note`} name="note" autoComplete="off" rows={3} value={f.note} onChange={up('note')} className="min-h-24 rounded-none border-[1.5px] border-[var(--color-ink)] bg-[var(--color-film-hi)] px-3 py-2 text-base md:text-base" />
      </div>
      <button type="submit" className="btn btn-ink fc-submit" disabled={!ready} aria-disabled={!ready}>{copy.submit}</button>
      <p className="fc-privacy">{copy.privacy}</p>
    </form>
  );
}
