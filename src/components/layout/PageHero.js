export default function PageHero({ title, subtitle, children }) {
  return (
    <header className="page-header">
      <h1 className="page-header__title">{title}</h1>
      {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
      {children && <div className="page-header__extra">{children}</div>}
    </header>
  );
}
