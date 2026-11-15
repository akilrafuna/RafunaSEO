// The leak calculator. Hydrates only when visible. The owner's own numbers, never market statistics.
import { useId, useState } from 'react';
import { Slider } from '../alkamanas/slider';
import Counter from '../react-bits/Counter';

type Lang = 'sq' | 'en' | 'de';
type Values = { searches: number; competitorShare: number; conversion: number; saleValue: number };
type Copy = {
  searches: string; share: string; conversion: string; sale: string; result: string; formula: string;
  example: string; disclaimer: string; unknown: string;
};
type Props = { lang: Lang; defaults: Values; copy: Copy; checkHref: string; checkLabel: string };

const locale: Record<Lang, string> = { sq: 'de-DE', en: 'en-GB', de: 'de-DE' };

export default function Calculator({ lang, defaults, copy, checkHref, checkLabel }: Props) {
  const [v, setV] = useState<Values>(defaults);
  const id = useId();
  const result = Math.round(v.searches * (v.competitorShare / 100) * (v.conversion / 100) * v.saleValue);
  const nf = new Intl.NumberFormat(locale[lang], { maximumFractionDigits: 1 });
  const eur = (n: number) => (lang === 'en' ? `€${nf.format(n)}` : `${nf.format(n)} €`);
  const isDefault = JSON.stringify(v) === JSON.stringify(defaults);

  const fields: { key: keyof Values; label: string; min: number; max: number; step: number; unit: string }[] = [
    { key: 'searches', label: copy.searches, min: 0, max: 5000, step: 10, unit: '' },
    { key: 'competitorShare', label: copy.share, min: 0, max: 100, step: 1, unit: '%' },
    { key: 'conversion', label: copy.conversion, min: 0, max: 50, step: 0.5, unit: '%' },
    { key: 'saleValue', label: copy.sale, min: 0, max: 3000, step: 5, unit: '€' },
  ];
  const set = (k: keyof Values, n: number, f: (typeof fields)[number]) =>
    setV((p) => ({ ...p, [k]: Number.isFinite(n) ? Math.min(f.max, Math.max(f.min, n)) : f.min }));

  return (
    <div className="calc-box">
      <div className="calc-fields">
        {fields.map((f) => (
          <div className="calc-field" key={f.key}>
            <div className="calc-row">
              <label htmlFor={`${id}-${f.key}`}>{f.label}</label>
              <span className="calc-num">
                <input
                  id={`${id}-${f.key}`}
                  type="number"
                  inputMode="decimal"
                  min={f.min}
                  max={f.max}
                  step={f.step}
                  value={v[f.key]}
                  onChange={(e) => set(f.key, parseFloat(e.target.value.replace(',', '.')), f)}
                />
                {f.unit && <span aria-hidden="true">{f.unit}</span>}
              </span>
            </div>
            <Slider
              min={f.min}
              max={f.max}
              step={f.step}
              value={[v[f.key]]}
              onValueChange={(n) => set(f.key, n[0], f)}
              aria-label={f.label}
            />
          </div>
        ))}
      </div>

      <div className="calc-out">
        <p className="label calc-out-label">{copy.result}</p>
        <output className="calc-result" htmlFor={fields.map((f) => `${id}-${f.key}`).join(' ')} aria-live="polite">
          <Counter
            value={result}
            locale={locale[lang]}
            format={{ maximumFractionDigits: 0 }}
            prefix={lang === 'en' ? '€' : undefined}
            suffix={lang === 'en' ? undefined : ' €'}
            fontSize="inherit"
            fontWeight="inherit"
            textColor="inherit"
            motionBlur={false}
            bounce={0.1}
            duration={0.6}
            intro={false}
          />
        </output>
        <p className="calc-formula">
          <span className="sr-label">{copy.formula}: </span>
          {nf.format(v.searches)} × {nf.format(v.competitorShare)}% × {nf.format(v.conversion)}% × {eur(v.saleValue)} = <b>{eur(result)}</b>
        </p>
        <p className="calc-legend">{copy.formula}</p>
        {isDefault && <p className="calc-example">{copy.example}</p>}
        <p className="calc-disclaimer">{copy.disclaimer}</p>
        <p className="calc-unknown">{copy.unknown}</p>
        <a className="btn btn-ink calc-cta" href={checkHref}>{checkLabel}</a>
      </div>
    </div>
  );
}
