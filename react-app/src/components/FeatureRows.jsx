// Alternating image / text rows — a compact replacement for long sticky panels.
export function FeatureRows({ items }) {
  return (
    <div className="ges-rows">
      {items.map((item, idx) => (
        <article key={item.id || item.title} id={item.id} className={`ges-row${idx % 2 ? ' -reverse' : ''}`}>
          <div className="ges-row_media">
            <img src={item.image} alt={item.alt || item.title} loading="lazy" />
          </div>
          <div className="ges-row_body">
            {item.eyebrow && <p className="ges-section_eyebrow">{item.eyebrow}</p>}
            <h3 className="ges-row_title">{item.title}</h3>
            <p className="ges-row_text">{item.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
