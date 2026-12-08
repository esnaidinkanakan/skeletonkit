import { useCallback, useEffect, useState } from 'react';
import { SkeletonGate, SkeletonAvatar } from '../../lib/index.js';
import Section from './Section.jsx';
import CodeBlock from './CodeBlock.jsx';

const PEOPLE = [
  { name: 'Ana Villanueva', role: 'Product designer', initials: 'AV', tone: '#FFD9C7' },
  { name: 'Jomar Dizon', role: 'Backend engineer', initials: 'JD', tone: '#D6E6FF' },
  { name: 'Kat Ocampo', role: 'Customer success', initials: 'KO', tone: '#DDF3DC' },
  { name: 'Rafael Lim', role: 'Engineering manager', initials: 'RL', tone: '#F1E2FF' },
];

const fakeFetch = (ms) => new Promise((resolve) => setTimeout(() => resolve(PEOPLE), ms));

export default function GateSection() {
  const [latency, setLatency] = useState(1600);
  const [loading, setLoading] = useState(true);
  const [people, setPeople] = useState([]);
  const [runs, setRuns] = useState(0);

  const load = useCallback(() => {
    setLoading(true);
    fakeFetch(latency).then((data) => {
      setPeople(data);
      setLoading(false);
      setRuns((r) => r + 1);
    });
  }, [latency]);

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const skeleton = (
    <ul className="people">
      {PEOPLE.map((p) => (
        <li key={p.name}>
          <SkeletonAvatar size={40} withText />
        </li>
      ))}
    </ul>
  );

  return (
    <Section
      id="gate"
      index="07"
      title="SkeletonGate"
      intro="Wrap real content once. The gate handles the swap, an optional delay so fast responses never flash a skeleton, a minimum display time so slow ones don't flicker, and a fade-in."
    >
      <div className="two-col">
        <div className="gate-demo">
          <div className="gate-demo__bar">
            <label>
              Simulated latency <output>{latency} ms</output>
              <input type="range" min={100} max={3000} step={100} value={latency} onChange={(e) => setLatency(+e.target.value)} />
            </label>
            <button type="button" className="btn btn--solid btn--sm" onClick={load} disabled={loading}>
              {loading ? 'Loading…' : 'Reload'}
            </button>
          </div>
          <p className="gate-demo__hint">
            Try 100–200 ms: with <code>delay={'{250}'}</code> the skeleton never appears.
          </p>
          <div className="gate-demo__frame">
            <SkeletonGate loading={loading} fallback={skeleton} delay={250} minDuration={500} label="Loading team members">
              <ul className="people" key={runs}>
                {people.map((p) => (
                  <li key={p.name}>
                    <span className="people__avatar" style={{ background: p.tone }}>{p.initials}</span>
                    <div>
                      <strong>{p.name}</strong>
                      <span>{p.role}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </SkeletonGate>
          </div>
        </div>

        <CodeBlock
          code={`const { data, isLoading } = useTeam();

<SkeletonGate
  loading={isLoading}
  delay={250}        // don't flash on fast loads
  minDuration={500}  // don't flicker on slow ones
  fallback={<SkeletonAvatar withText />}
>
  <TeamList people={data} />
</SkeletonGate>`}
        />
      </div>
    </Section>
  );
}
