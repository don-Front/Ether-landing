const ETHER_LINKS = [
  { label: 'Grants', href: '#community' },
  { label: 'Generator', href: '#create' },
  { label: 'Careers', href: '#footer' },
  { label: 'Disclaimer', href: '#footer' },
]

const CONNECT_LINKS = [
  { label: 'Services', href: '#create' },
  { label: 'Blog', href: '#journey' },
  { label: 'Newsletter', href: '#footer' },
]

export function SiteFooter() {
  return (
    <footer className="site-footer" id="footer">
      <div className="wrap footer-grid">
        <div>
          <a className="brand" href="#top">
            Ether
          </a>
          <p>Managed by Artificial Intelligence</p>
          <ul className="socials" aria-label="Social">
            <Social label="YouTube" path="M3 6.2A2.2 2.2 0 0 1 5.2 4h9.6A2.2 2.2 0 0 1 17 6.2v7.6a2.2 2.2 0 0 1-2.2 2.2H5.2A2.2 2.2 0 0 1 3 13.8Zm6.1 1.4v4.8L12.6 10Z" />
            <Social label="X" path="M4 4.5h2.1l2.6 3.4L11.6 4.5H16l-4.3 5.1L16.2 15.5h-2.1l-2.9-3.8-3.1 3.8H4l4.6-5.5Z" />
            <Social label="Discord" path="M6 5.2c1.2-.5 2.4-.8 4-.8s2.8.3 4 .8l.6 6.2a7 7 0 0 1-2.2 1.2l-.5-.8a6 6 0 0 1-1.9.6l-.6-.9h-2.8l-.6.9a6 6 0 0 1-1.9-.6l-.5.8a7 7 0 0 1-2.2-1.2Zm2.3 3.3a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8Zm3.4 0a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8Z" />
            <Social label="Instagram" path="M7 4h6a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Zm6.2 1.6a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6ZM10 7.2A2.8 2.8 0 1 0 10 12.8 2.8 2.8 0 0 0 10 7.2Z" />
            <Social label="GitHub" path="M10 4a6 6 0 0 0-1.9 11.7c.3 0 .4-.1.4-.3v-1.1c-1.7.4-2-.8-2-.8-.3-.7-.7-.9-.7-.9-.6-.4 0-.4 0-.4.6 0 1 .6 1 .6.5 1 1.4.7 1.8.5.1-.4.2-.7.4-.8-1.3-.2-2.7-.7-2.7-3 0-.7.2-1.2.6-1.6-.1-.2-.3-.8 0-1.6 0 0 .5-.2 1.7.6a5.8 5.8 0 0 1 3 0c1.2-.8 1.7-.6 1.7-.6.3.8.1 1.4 0 1.6.4.4.6.9.6 1.6 0 2.3-1.4 2.8-2.7 3 .3.2.5.6.5 1.2v1.8c0 .2.1.4.4.3A6 6 0 0 0 10 4Z" />
            <Social label="Telegram" path="M4.2 9.6 15.8 5.2c.6-.2 1.1.2.9.9l-2 9.4c-.1.6-.8.9-1.3.6l-2.8-2.1-1.5 1.4c-.2.2-.5.1-.6-.2l-.3-2.6 5.2-4.7c.2-.2 0-.4-.2-.3L6.6 11.1 4.4 10.4c-.6-.2-.6-.9-.2-.8Z" />
          </ul>
        </div>
        <div className="footer-cols">
          <nav aria-label="Ether">
            <p>Ether</p>
            {ETHER_LINKS.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <nav aria-label="Get connected">
            <p>Get connected</p>
            {CONNECT_LINKS.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}

function Social({ label, path }: { label: string; path: string }) {
  return (
    <li>
      <a href="#footer" aria-label={label}>
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d={path} fill="currentColor" />
        </svg>
      </a>
    </li>
  )
}
