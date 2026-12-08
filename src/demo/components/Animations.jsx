import { useEffect } from 'react';
import { Skeleton, SkeletonText, defineSkeletonAnimation } from '../../lib/index.js';
import Section from './Section.jsx';
import CodeBlock from './CodeBlock.jsx';

const BUILT_IN = [
  { name: 'shimmer', desc: 'Soft highlight sweeps across. The default.' },
  { name: 'wave', desc: 'Gradient band rolls through the block.' },
  { name: 'pulse', desc: 'Opacity breathes in and out.' },
  { name: 'fade', desc: 'Colour cross-fades base ⇄ highlight.' },
  { name: 'scan', desc: 'A thin bright line passes over.' },
  { name: 'none', desc: 'Static. Also used for reduced motion.' },
];

function Tile({ name, desc, custom }) {
  return (
    <div className="anim-tile">
      <div className="anim-tile__stage">
        <Skeleton animation={name} height={64} radius={10} />
        <SkeletonText animation={name} lines={2} lineHeight="0.65em" />
      </div>
      <div className="anim-tile__meta">
        <code>{`animation="${name}"`}</code>
        {custom && <span className="badge">custom</span>}
      </div>
      <p>{desc}</p>
    </div>
  );
}

export default function AnimationsSection() {
  useEffect(() => {
    // Registered from JS at runtime.
    defineSkeletonAnimation('glow', {
      keyframes: `
        0%, 100% { box-shadow: inset 0 0 0 1px rgba(36, 91, 74, 0); }
        50%      { box-shadow: inset 0 0 0 1px rgba(36, 91, 74, .55), 0 0 18px rgba(36, 91, 74, .18); }`,
    });
    defineSkeletonAnimation('sweep-diagonal', {
      target: 'sheen',
      sheen: 'linear-gradient(120deg, transparent 35%, var(--sk-highlight) 50%, transparent 65%)',
      timing: 'ease-in-out',
      keyframes: `from { transform: translate(-100%, 0); } to { transform: translate(100%, 0); }`,
    });
  }, []);

  return (
    <section id="animations" className="section">
      <header className="section__head">
        <span className="section__index">06</span>
        <div>
          <h2>Animations</h2>
          <p className="section__intro">
            Five built-ins, all honouring <code>prefers-reduced-motion</code>. Need something else? Register
            keyframes from JS, or write a CSS class — any name you pass becomes <code>.sk--name</code>.
          </p>
        </div>
      </header>

      <div className="anim-grid">
        {BUILT_IN.map((a) => (
          <Tile key={a.name} {...a} />
        ))}
        <Tile name="glow" desc="Registered with defineSkeletonAnimation()." custom />
        <Tile name="sweep-diagonal" desc="A custom ::after sheen at 120°." custom />
        <Tile name="stripes" desc="Pure CSS — see demo.css, no JS at all." custom />
      </div>

      <div className="two-col">
        <CodeBlock
          label="Register from JS"
          code={`import { defineSkeletonAnimation, Skeleton } from 'skeletonkit';

defineSkeletonAnimation('glow', {
  keyframes: \`
    0%, 100% { box-shadow: inset 0 0 0 1px rgba(36,91,74,0); }
    50%      { box-shadow: inset 0 0 0 1px rgba(36,91,74,.55); }\`,
});

<Skeleton animation="glow" />`}
        />
        <CodeBlock
          label="Or plain CSS"
          code={`.sk--stripes {
  background-image: repeating-linear-gradient(
    -45deg,
    var(--sk-base) 0 10px,
    var(--sk-highlight) 10px 20px
  );
  background-size: 28px 28px;
  animation: stripes var(--sk-duration) linear infinite;
}
@keyframes stripes { to { background-position: 28px 0; } }

/* then */ <Skeleton animation="stripes" />`}
        />
      </div>
    </section>
  );
}
