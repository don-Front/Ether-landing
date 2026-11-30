const STATS = [
  { value: '10.2M+', label: 'Active accounts', tone: 'lime' },
  { value: '300+', label: 'Projects', tone: 'violet' },
  { value: '1000+', label: 'Topics', tone: 'lime' },
]

export function Community() {
  return (
    <section className="community" id="community">
      <svg className="trails" viewBox="0 0 1200 520" aria-hidden="true">
        <path d="M-20 430C180 430 240 80 520 150" fill="none" stroke="url(#violet)" strokeWidth="3" />
        <path d="M1220 40C980 80 860 420 560 360" fill="none" stroke="url(#lime)" strokeWidth="3" />
        <defs>
          <linearGradient id="violet" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7c4dff" stopOpacity="0" />
            <stop offset="0.4" stopColor="#a78bfa" />
            <stop offset="1" stopColor="#7c4dff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lime" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d8ff3e" stopOpacity="0" />
            <stop offset="0.45" stopColor="#b6ff4a" />
            <stop offset="1" stopColor="#d8ff3e" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
      <div className="wrap community-grid">
        <h2>
          Join a community
          <br />
          of millions.
        </h2>
        <ul>
          {STATS.map((stat) => (
            <li key={stat.label} className={stat.tone}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
