import Hero from './components/Hero.jsx';
import Section from './components/Section.jsx';
import Playground from './components/Playground.jsx';
import { TextSection, AvatarSection, CardSection, TableSection } from './components/Components.jsx';
import AnimationsSection from './components/Animations.jsx';
import GateSection from './components/GateDemo.jsx';
import ApiSection from './components/ApiReference.jsx';

const NAV = [
  ['playground', 'Playground'],
  ['text', 'Text'],
  ['avatars', 'Avatars'],
  ['cards', 'Cards'],
  ['tables', 'Tables'],
  ['animations', 'Animations'],
  ['gate', 'Gate'],
  ['api', 'API'],
];

export default function App() {
  return (
    <>
      <header className="topbar">
        <a href="#top" className="brand">
          <span className="brand__mark" aria-hidden="true">
            <i /><i /><i />
          </span>
          SkeletonKit
          <span className="brand__ver">v1.0</span>
        </a>
        <nav className="topbar__nav" aria-label="Sections">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </nav>
        <a className="topbar__gh" href="https://github.com/esnaidinkanakan" target="_blank" rel="noreferrer">
          GitHub ↗
        </a>
      </header>

      <main className="page">
        <Hero />

        <Section
          id="playground"
          index="01"
          title="Playground"
          intro="Everything below the controls is wrapped in one SkeletonTheme. Change a value and every skeleton follows."
        >
          <Playground />
        </Section>

        <TextSection />
        <AvatarSection />
        <CardSection />
        <TableSection />
        <AnimationsSection />
        <GateSection />
        <ApiSection />
      </main>

      <footer className="footer">
        <span>SkeletonKit · MIT License</span>
        <span>Designed &amp; built by Edin</span>
      </footer>
    </>
  );
}
