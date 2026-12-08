export default function Section({ id, index, title, intro, children }) {
  return (
    <section id={id} className="section">
      <header className="section__head">
        <span className="section__index">{index}</span>
        <div>
          <h2>{title}</h2>
          {intro && <p className="section__intro">{intro}</p>}
        </div>
      </header>
      {children}
    </section>
  );
}

export function Specimen({ title, note, children, code, wide = false }) {
  return (
    <div className={`specimen ${wide ? 'specimen--wide' : ''}`}>
      <div className="specimen__label">
        <strong>{title}</strong>
        {note && <span>{note}</span>}
      </div>
      <div className="specimen__stage">{children}</div>
      {code}
    </div>
  );
}
