export default function Section({ id, title, children, more }) {
  return (
    <section className="section" aria-labelledby={id}>
      <h2 id={id} className="section__title">
        {title}
      </h2>
      {children}
      {more && <div className="section__more">{more}</div>}
    </section>
  );
}
