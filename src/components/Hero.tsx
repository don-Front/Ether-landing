type HeroProps = {
  onTry: () => void
}

export function Hero({ onTry }: HeroProps) {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-copy">
        <h1>
          Harnessing Artificial
          <br /> Intelligence Tools for
          <br /> Naturally Image Generator
        </h1>
        <div className="hero-note">
          <div className="emoji-row" aria-hidden="true">
            <span>🔥</span>
            <span>😍</span>
            <span>👍</span>
          </div>
          <p>
            In the realm of creativity, technology has become a powerful ally for artists, writers,
            designers, and creators of all kinds. Artificially intelligent (AI) tools have emerged as
            valuable companions, assisting naturally creative humans in their creative processes.
          </p>
        </div>
      </div>

      <div className="wrap collage">
        <figure className="tile bird">
          <img src="/images/bird-3.jpg" alt="A vividly colored macaw, generated as a close portrait" />
          <figcaption>AI Generator</figcaption>
        </figure>
        <article className="tile projects">
          <strong>
            300+
            <br />
            Projects
          </strong>
        </article>
        <div className="tile mark" aria-hidden="true">
          <Mark />
        </div>
        <article className="tile community-card">
          <h2>We have the best AI image generator</h2>
          <div className="faces">
            <img src="/images/face-a.jpg" alt="" />
            <img src="/images/face-b.jpg" alt="" />
            <img src="/images/face-c.jpg" alt="" />
            <p>
              <b>Join our Community.</b>
              <span>We are waiting for you</span>
            </p>
          </div>
        </article>
        <button type="button" className="tile try-free" onClick={onTry}>
          Try Free <Arrow />
        </button>
      </div>
    </section>
  )
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Mark() {
  return (
    <svg viewBox="0 0 240 180" aria-hidden="true">
      <rect width="240" height="180" rx="28" fill="#2a1464" />
      <path d="M34 26h28L48 78l22 68H42L22 84Z" fill="#09090d" />
      <path d="M62 22h34L74 70 96 22h22L78 92 52 22Z" fill="#09090d" />
      <path d="M118 58 176 154 78 154Z" fill="#f6f6f8" />
      <path d="M186 24v40M166 44h40" stroke="#d8ff3e" strokeWidth="14" strokeLinecap="round" />
      <circle cx="206" cy="102" r="8" fill="#d8ff3e" />
    </svg>
  )
}
