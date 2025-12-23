import { Link } from 'react-router-dom'
import { site } from '../content/site'

const quickLinks = [
  { label: 'About', to: '/about' },
  { label: 'Admissions', to: '/admissions' },
  { label: 'Departments', to: '/departments' },
  { label: 'Campus Life', to: '/campus-life' },
  { label: 'Contact', to: '/contact' },
]

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-title">{site.name}</div>
          <div className="footer-muted">{site.description}</div>
        </div>

        <div>
          <div className="footer-heading">Quick links</div>
          <div className="footer-links">
            {quickLinks.map((l) => (
              <Link key={l.to} to={l.to} className="footer-link">
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div className="footer-heading">Contact</div>
          <div className="footer-muted">{site.contact.addressLine1}</div>
          <div className="footer-muted">{site.contact.addressLine2}</div>
          <div className="footer-muted">
            <a className="footer-link" href={`tel:${site.contact.phone.replaceAll(' ', '')}`}>
              {site.contact.phone}
            </a>
          </div>
          <div className="footer-muted">
            <a className="footer-link" href={`mailto:${site.contact.email}`}>
              {site.contact.email}
            </a>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <div className="footer-muted">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </div>
        <div className="footer-muted">
          Built with React + Vite.
        </div>
      </div>
    </footer>
  )
}

