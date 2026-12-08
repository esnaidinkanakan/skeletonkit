import Section from './Section.jsx';
import CodeBlock from './CodeBlock.jsx';

const API = [
  {
    name: 'Skeleton',
    props: [
      ['width / height', 'number | string', '100% / 1em', 'Numbers are px.'],
      ['radius', 'number | string', '6px', 'Border radius.'],
      ['circle', 'boolean', 'false', 'Perfect circle.'],
      ['inline', 'boolean', 'false', 'Sit inside a line of text.'],
      ['count', 'number', '1', 'Repeat; fractions shorten the last one (2.5).'],
      ['animation', 'string', "'shimmer'", 'shimmer · wave · pulse · fade · scan · none · any custom name.'],
      ['duration / delay', 'number (s) | string', '1.5s / 0s', 'Animation timing.'],
      ['direction', "'ltr' | 'rtl'", "'ltr'", 'Sweep direction.'],
      ['baseColor / highlightColor', 'string', 'theme', 'Per-instance colours.'],
      ['enableAnimation', 'boolean', 'true', 'Turn motion off.'],
    ],
  },
  {
    name: 'SkeletonText',
    props: [
      ['lines', 'number', '3', 'Number of lines.'],
      ['heading / headingWidth', 'boolean / string', "false / '55%'", 'Taller first line.'],
      ['lineHeight / gap', 'string', "'0.8em' / '0.65em'", 'Bar height and spacing.'],
      ['widths', 'array', '—', 'Exact width per line.'],
      ['lastLineWidth', 'string', "'60%'", 'Short last line.'],
      ['stagger', 'boolean | number', 'false', 'Offset each line’s animation (seconds).'],
    ],
  },
  {
    name: 'SkeletonAvatar',
    props: [
      ['size', 'number | string', '40', 'Diameter.'],
      ['shape', "'circle' | 'rounded' | 'square'", "'circle'", ''],
      ['status', 'boolean', 'false', 'Presence dot.'],
      ['withText / textLines', 'boolean / number', 'false / 2', 'Name & subtitle lines.'],
    ],
  },
  {
    name: 'SkeletonAvatarGroup',
    props: [
      ['count / size', 'number', '3 / 32', ''],
      ['overlap', 'number', '0.3', 'Fraction of size to overlap.'],
    ],
  },
  {
    name: 'SkeletonCard',
    props: [
      ['layout', "'vertical' | 'horizontal'", "'vertical'", ''],
      ['media', 'boolean', 'true', 'Image area.'],
      ['mediaHeight / mediaWidth', 'number', '168 / 160', 'Vertical / horizontal media size.'],
      ['avatar / title', 'boolean', 'false / true', 'Author row and heading.'],
      ['lines / actions', 'number', '3 / 0', 'Body lines and buttons.'],
      ['footer / bordered', 'boolean', 'false / true', ''],
      ['padding', 'number | string', '18', ''],
    ],
  },
  {
    name: 'SkeletonTable',
    props: [
      ['rows / columns', 'number', '5 / 4', ''],
      ['header', 'boolean', 'true', 'Header row.'],
      ['checkbox / avatarColumn / actions', 'boolean', 'false', 'Extra column types.'],
      ['columnTemplate', 'string', 'auto', 'Any grid-template-columns value.'],
      ['density', "'comfortable' | 'compact'", "'comfortable'", ''],
      ['striped / bordered', 'boolean', 'false / true', ''],
    ],
  },
  {
    name: 'SkeletonGate',
    props: [
      ['loading', 'boolean', '—', 'Show fallback while true.'],
      ['fallback', 'ReactNode', '—', 'The skeleton.'],
      ['delay', 'number (ms)', '0', 'Wait before showing the skeleton.'],
      ['minDuration', 'number (ms)', '0', 'Keep skeleton at least this long.'],
      ['fade', 'boolean', 'true', 'Fade real content in.'],
      ['label', 'string', "'Loading content'", 'Screen-reader text.'],
    ],
  },
  {
    name: 'SkeletonTheme',
    props: [
      ['scheme', "'light' | 'dark'", '—', 'Colour preset.'],
      ['…any Skeleton prop', '', '', 'animation, duration, radius, colours, direction, enableAnimation.'],
    ],
  },
];

export default function ApiSection() {
  return (
    <Section id="api" index="08" title="API" intro="Every composite also accepts the Skeleton animation props and passes them down.">
      <div className="two-col two-col--top">
        <CodeBlock
          label="Getting started"
          code={`npm install skeletonkit

import { SkeletonCard, SkeletonTheme } from 'skeletonkit';
import 'skeletonkit/style.css';

export default function Feed({ loading }) {
  return (
    <SkeletonTheme animation="wave" duration={1.2}>
      {loading ? <SkeletonCard media avatar /> : <Post />}
    </SkeletonTheme>
  );
}`}
        />
        <CodeBlock
          label="Theme with CSS variables"
          code={`:root {
  --sk-base: #e8e6e1;
  --sk-highlight: #f6f5f2;
  --sk-radius: 6px;
  --sk-duration: 1.5s;
  --sk-border: rgba(0,0,0,.08);
}

/* Dark mode: add class="sk-dark" to any wrapper */`}
        />
      </div>

      <div className="api">
        {API.map((c) => (
          <div className="api__block" key={c.name}>
            <h3>&lt;{c.name} /&gt;</h3>
            <div className="api__table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Prop</th>
                    <th>Type</th>
                    <th>Default</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {c.props.map(([p, t, d, n]) => (
                    <tr key={p}>
                      <td><code>{p}</code></td>
                      <td>{t}</td>
                      <td><code>{d}</code></td>
                      <td>{n}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
