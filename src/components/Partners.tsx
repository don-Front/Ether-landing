const PARTNERS = ['brave', 'CIRCLE', 'Discord', 'Google', 'jump', 'lolla', 'MAGIC EDEN']

export function Partners() {
  return (
    <section className="partners" id="partners" aria-label="Integrations">
      <div className="wrap">
        <p>Powering tools and integrations from companies all around the world</p>
        <ul>
          {PARTNERS.map((name) => (
            <li key={name} className={`logo logo-${name.toLowerCase().replace(/\s+/g, '-')}`}>
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
