import { Link } from 'react-router-dom'
import { site } from '../content/site'

const highlights = [
  {
    title: 'Outcome-driven academics',
    body: 'Curriculum focused on fundamentals, projects, and industry-ready skills.',
  },
  {
    title: 'Student-first campus',
    body: 'Clubs, labs, sports, and mentoring to support holistic growth.',
  },
  {
    title: 'Career support',
    body: 'Workshops, internships, and placement preparation throughout the year.',
  },
]

const quickStats = [
  { label: 'Programs', value: '10+' },
  { label: 'Student clubs', value: '20+' },
  { label: 'Labs & centers', value: '15+' },
  { label: 'Recruiters', value: '100+' },
]

const news = [
  { title: 'Admissions open for the new academic year', meta: 'Admissions' },
  { title: 'Hackathon week: build, learn, and win', meta: 'Events' },
  { title: 'Industry talk series: careers in AI & data', meta: 'Seminar' },
]

export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="pill">Institute Website • Template</div>
            <h1 className="hero-title">
              {site.name} — {site.tagline}
            </h1>
            <p className="hero-subtitle">{site.description}</p>

            <div className="hero-actions">
              <Link className="btn btn-primary" to={site.links.admissions}>
                Explore admissions
              </Link>
              <Link className="btn btn-ghost" to="/about">
                Learn about us
              </Link>
            </div>

            <div className="hero-note">
              Tip: Update campus details in <code>src/content/site.ts</code>.
            </div>
          </div>

          <div className="hero-card" aria-label="Highlights">
            <div className="hero-card-top">
              <div className="hero-card-title">Why students choose {site.name}</div>
              <div className="hero-card-muted">A quick snapshot</div>
            </div>
            <div className="hero-card-grid">
              {highlights.map((h) => (
                <div key={h.title} className="card">
                  <div className="card-title">{h.title}</div>
                  <div className="card-body">{h.body}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">At a glance</h2>
            <p className="section-subtitle">
              Replace these placeholder metrics with your actual institute statistics.
            </p>
          </div>

          <div className="stat-grid">
            {quickStats.map((s) => (
              <div key={s.label} className="stat">
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container section-split">
          <div>
            <h2 className="section-title">Departments</h2>
            <p className="section-subtitle">
              Explore major disciplines, labs, and faculty. Add or rename departments as needed.
            </p>
            <Link className="btn btn-primary" to={site.links.departments}>
              View departments
            </Link>
          </div>

          <div className="grid-2">
            <div className="card">
              <div className="card-title">Engineering & Technology</div>
              <div className="card-body">
                Computer Science, Electronics, Mechanical, Civil, Electrical and more.
              </div>
            </div>
            <div className="card">
              <div className="card-title">Sciences & Humanities</div>
              <div className="card-body">
                Foundational sciences, communication, and critical thinking.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head row">
            <div>
              <h2 className="section-title">News & events</h2>
              <p className="section-subtitle">Keep students informed with timely updates.</p>
            </div>
            <Link className="btn btn-ghost" to={site.links.campusLife}>
              See campus life
            </Link>
          </div>

          <div className="grid-3">
            {news.map((n) => (
              <div key={n.title} className="card">
                <div className="card-kicker">{n.meta}</div>
                <div className="card-title">{n.title}</div>
                <div className="card-body">
                  Add dates, registration links, and details. This is a placeholder item.
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container cta-inner">
          <div>
            <h2 className="cta-title">Ready to join {site.name}?</h2>
            <p className="cta-subtitle">See eligibility, key dates, and how to apply.</p>
          </div>
          <div className="cta-actions">
            <Link className="btn btn-invert" to={site.links.admissions}>
              Start application
            </Link>
            <Link className="btn btn-invert-ghost" to={site.links.contact}>
              Contact admissions
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

