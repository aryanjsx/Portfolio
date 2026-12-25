export default function ImpactStats({ items }) {
  const stats = (items || []).filter((item) => item?.value && item?.label);
  if (stats.length === 0) return null;

  return (
    <dl className="impact">
      {stats.map((item) => (
        <div key={item.label} className="impact__item">
          <dt className="impact__value">{item.value}</dt>
          <dd className="impact__label">{item.label}</dd>
        </div>
      ))}
    </dl>
  );
}
