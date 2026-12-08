export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__copy">
        <p className="eyebrow">React · CSS variables · zero dependencies</p>
        <h1>
          Placeholders that <em>hold the shape</em> of what's coming.
        </h1>
        <p className="hero__lede">
          SkeletonKit gives you text, card, table and avatar skeletons that match your real layout, plus
          five built-in animations and a one-line API for your own.
        </p>
        <div className="hero__install">
          <code>npm install skeletonkit</code>
        </div>
        <div className="hero__links">
          <a href="#playground" className="btn btn--solid">Open the playground</a>
          <a href="#api" className="btn">API reference</a>
        </div>
      </div>
    </section>
  );
}
