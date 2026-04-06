function PageHero({ eyebrow, title, description, actions, aside, className = '' }) {
  return (
    <section className={`page-hero ${className}`.trim()}>
      <div className="page-hero-copy">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p className="page-intro">{description}</p>
        {actions ? <div className="page-hero-actions">{actions}</div> : null}
      </div>
      {aside ? <div className="page-hero-aside">{aside}</div> : null}
    </section>
  )
}

export default PageHero
