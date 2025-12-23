import { Link } from 'react-router-dom'
import { site } from '../content/site'

const values = [
  { title: 'Excellence', body: 'Strong fundamentals, high standards, and continuous improvement.' },
  { title: 'Integrity', body: 'Ethical learning and responsible leadership.' },
  { title: 'Innovation', body: 'Hands-on projects, research mindset, and problem solving.' },
  { title: 'Community', body: 'Inclusive campus culture and student support.' },
]

export function AboutPage() {
  return (
    <section className="page">
      <div className="container">
        <div className="page-head">
          <h1 className="page-title">About {site.name}</h1>
          <p className="page-subtitle">
            This page is ready for your institute story—founding year, trust/management, approvals,
            and achievements.
          </p>
        </div>

        <div className="grid-2">
          <div className="card">
            <div className="card-title">Mission</div>
            <div className="card-body">
              Provide quality education, practical exposure, and an environment where students grow
              into competent professionals.
            </div>
          </div>
          <div className="card">
            <div className="card-title">Vision</div>
            <div className="card-body">
              Become a leading institute known for academic excellence, innovation, and societal
              impact.
            </div>
          </div>
        </div>

        <div className="section-spacer" />

        <div className="section-head">
          <h2 className="section-title">Core values</h2>
          <p className="section-subtitle">The principles that shape teaching and campus culture.</p>
        </div>

        <div className="grid-4">
          {values.map((v) => (
            <div key={v.title} className="card">
              <div className="card-title">{v.title}</div>
              <div className="card-body">{v.body}</div>
            </div>
          ))}
        </div>

        <div className="section-spacer" />

        <div className="card callout">
          <div>
            <div className="card-title">Want to know more?</div>
            <div className="card-body">
              Explore admissions and departments, or reach out to the office for brochures and
              campus visits.
            </div>
          </div>
          <div className="callout-actions">
            <Link className="btn btn-primary" to={site.links.admissions}>
              Admissions
            </Link>
            <Link className="btn btn-ghost" to={site.links.contact}>
              Contact
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

