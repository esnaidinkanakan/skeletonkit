import { useMemo, useState } from 'react';
import {
  SkeletonTheme,
  SkeletonCard,
  SkeletonAvatar,
  SkeletonAvatarGroup,
  SkeletonText,
  SkeletonTable,
  Skeleton,
} from '../../lib/index.js';
import CodeBlock from './CodeBlock.jsx';

const ANIMATIONS = ['shimmer', 'wave', 'pulse', 'fade', 'scan', 'none'];
const PRESETS = {
  light: { base: '#e8e6e1', highlight: '#f6f5f2' },
  dark: { base: '#26262b', highlight: '#34343b' },
};

function Segmented({ options, value, onChange, label }) {
  return (
    <div className="control">
      <span className="control__label">{label}</span>
      <div className="segmented" role="radiogroup" aria-label={label}>
        {options.map((o) => (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={value === o}
            className={value === o ? 'is-active' : ''}
            onClick={() => onChange(o)}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

function Range({ label, value, min, max, step, unit, onChange }) {
  return (
    <label className="control">
      <span className="control__label">
        {label} <output>{value}{unit}</output>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} />
    </label>
  );
}

function Color({ label, value, onChange }) {
  return (
    <label className="control control--color">
      <span className="control__label">{label}</span>
      <span className="swatch">
        <input type="color" value={value} onChange={(e) => onChange(e.target.value)} />
        <code>{value}</code>
      </span>
    </label>
  );
}

export default function Playground() {
  const [animation, setAnimation] = useState('shimmer');
  const [duration, setDuration] = useState(1.5);
  const [radius, setRadius] = useState(6);
  const [scheme, setScheme] = useState('light');
  const [base, setBase] = useState(PRESETS.light.base);
  const [highlight, setHighlight] = useState(PRESETS.light.highlight);
  const [direction, setDirection] = useState('ltr');
  const [stagger, setStagger] = useState(false);

  const switchScheme = (s) => {
    setScheme(s);
    setBase(PRESETS[s].base);
    setHighlight(PRESETS[s].highlight);
  };

  const code = useMemo(
    () => `<SkeletonTheme
  animation="${animation}"
  duration={${duration}}
  radius={${radius}}
  baseColor="${base}"
  highlightColor="${highlight}"${direction === 'rtl' ? '\n  direction="rtl"' : ''}
>
  <SkeletonCard media avatar lines={2} actions={2}${stagger ? ' stagger' : ''} />
  <SkeletonTable rows={4} columns={3} avatarColumn${stagger ? ' stagger' : ''} />
</SkeletonTheme>`,
    [animation, duration, radius, base, highlight, direction, stagger]
  );

  return (
    <div className="playground">
      <aside className="playground__controls">
        <Segmented label="Animation" options={ANIMATIONS} value={animation} onChange={setAnimation} />
        <Range label="Duration" value={duration} min={0.4} max={4} step={0.1} unit="s" onChange={setDuration} />
        <Range label="Radius" value={radius} min={0} max={20} step={1} unit="px" onChange={setRadius} />
        <Segmented label="Scheme" options={['light', 'dark']} value={scheme} onChange={switchScheme} />
        <div className="control-pair">
          <Color label="Base" value={base} onChange={setBase} />
          <Color label="Highlight" value={highlight} onChange={setHighlight} />
        </div>
        <Segmented label="Direction" options={['ltr', 'rtl']} value={direction} onChange={setDirection} />
        <label className="toggle">
          <input type="checkbox" checked={stagger} onChange={(e) => setStagger(e.target.checked)} />
          <span className="toggle__track" />
          Stagger lines
        </label>
      </aside>

      <div className={`playground__preview ${scheme === 'dark' ? 'sk-dark is-dark' : ''}`}>
        <SkeletonTheme
          animation={animation}
          duration={duration}
          radius={radius}
          baseColor={base}
          highlightColor={highlight}
          direction={direction}
        >
          <div className="pv-grid">
            <SkeletonCard media avatar lines={2} actions={2} stagger={stagger} mediaHeight={140} />

            <div className="pv-stack">
              <div className="pv-panel">
                <div className="pv-row">
                  <Skeleton width={120} height={14} />
                  <SkeletonAvatarGroup count={4} size={28} />
                </div>
                <SkeletonText lines={4} stagger={stagger} />
              </div>
              <div className="pv-panel">
                {[0, 1, 2].map((i) => (
                  <SkeletonAvatar key={i} size={40} withText status={i === 0} shape={i === 2 ? 'rounded' : 'circle'} />
                ))}
              </div>
            </div>

            <div className="pv-wide">
              <SkeletonTable rows={4} columns={3} avatarColumn actions stagger={stagger} />
            </div>
          </div>
        </SkeletonTheme>
      </div>

      <div className="playground__code">
        <CodeBlock code={code} />
      </div>
    </div>
  );
}
