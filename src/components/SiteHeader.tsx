import { useEffect, useState } from 'react'

const MENUS = [
  {
    label: 'Learn',
    items: [
      { label: 'How generation works', href: '#create' },
      { label: 'Prompt craft', href: '#create' },
      { label: 'Community journal', href: '#journey' },
    ],
  },
  {
    label: 'Build',
    items: [
      { label: 'Image synthesis', href: '#create' },
      { label: 'Style presets', href: '#create' },
      { label: 'Integrations', href: '#partners' },
    ],
  },
  {
    label: 'Product',
    items: [
      { label: 'Try the generator', href: '#create' },
      { label: 'Active accounts', href: '#community' },
      { label: 'Generated gallery', href: '#journey' },
    ],
  },
  {
    label: 'Community',
    items: [
      { label: 'Join millions', href: '#community' },
      { label: 'Journey through art', href: '#journey' },
      { label: 'Get connected', href: '#footer' },
    ],
  },
] as const

type SiteHeaderProps = {
  onTry: () => void
}

export function SiteHeader({ onTry }: SiteHeaderProps) {
  const [open, setOpen] = useState<string | null>(null)
  const [mobile, setMobile] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobile ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobile])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <a className="brand" href="#top" onClick={() => setMobile(false)}>
        Ether
      </a>
      <nav className={`nav${mobile ? ' is-open' : ''}`} aria-label="Primary">
        {MENUS.map((menu) => (
          <div
            className={`nav-item${open === menu.label ? ' is-open' : ''}`}
            key={menu.label}
            onMouseEnter={() => setOpen(menu.label)}
            onMouseLeave={() => setOpen(null)}
          >
            <button
              type="button"
              className="nav-trigger"
              aria-expanded={open === menu.label}
              onClick={() => setOpen(open === menu.label ? null : menu.label)}
            >
              {menu.label}
              <Chevron />
            </button>
            <div className="nav-menu" role="menu">
              {menu.items.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  role="menuitem"
                  onClick={() => {
                    setOpen(null)
                    setMobile(false)
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        ))}
        <button
          type="button"
          className="nav-try"
          onClick={() => {
            setMobile(false)
            onTry()
          }}
        >
          Try Free
        </button>
      </nav>
      <button
        type="button"
        className="menu-toggle"
        aria-label={mobile ? 'Close menu' : 'Open menu'}
        aria-expanded={mobile}
        onClick={() => setMobile((value) => !value)}
      >
        <span />
        <span />
      </button>
    </header>
  )
}

function Chevron() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true">
      <path d="M2.2 4.2 6 8l3.8-3.8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}
