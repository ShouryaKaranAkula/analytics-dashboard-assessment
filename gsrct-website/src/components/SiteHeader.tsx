import { useMemo, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { site } from '../content/site'

type NavItem = { label: string; to: string }

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const navItems: NavItem[] = useMemo(
    () => [
      { label: 'Home', to: '/' },
      { label: 'About', to: '/about' },
      { label: 'Admissions', to: '/admissions' },
      { label: 'Departments', to: '/departments' },
      { label: 'Campus Life', to: '/campus-life' },
      { label: 'Contact', to: '/contact' },
    ],
    [],
  )

  return (
    <header className="site-header">
      <div className="container header-row">
        <NavLink to="/" className="brand" aria-label={`${site.name} home`}>
          <span className="brand-mark" aria-hidden="true">
            G
          </span>
          <span className="brand-text">
            <span className="brand-name">{site.name}</span>
            <span className="brand-tagline">{site.tagline}</span>
          </span>
        </NavLink>

        <nav className="nav-desktop" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <NavLink
            className="btn btn-primary btn-sm header-cta"
            to={site.links.admissions}
            onClick={() => setMobileOpen(false)}
          >
            Apply Now
          </NavLink>

          <button
            type="button"
            className="icon-btn nav-toggle"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className="hamburger" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <div className={`nav-mobile ${mobileOpen ? 'open' : ''}`} id="mobile-nav">
        <div className="container nav-mobile-inner">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-link mobile ${isActive ? 'active' : ''}`}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink className="btn btn-primary" to={site.links.admissions} onClick={() => setMobileOpen(false)}>
            Apply Now
          </NavLink>
        </div>
      </div>
    </header>
  )
}

