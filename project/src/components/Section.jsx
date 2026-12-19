import Reveal from "./Reveal.jsx";

function Section({ id, index, title, children }) {
  return (
    <section id={id} className="section">
      <Reveal className="section-head">
        <span className="section-index mono">{index}</span>
        <h2 className="section-title">{title}</h2>
        <span className="section-rule" />
      </Reveal>
      {children}
    </section>
  );
}

export default Section;
