import { Link } from 'react-router-dom'
import { site } from '../content/site'

const departments = [
  {
    title: 'Computer Science & Engineering',
    body: 'Programming, data structures, AI/ML, cloud, and modern software development.',
    tags: ['AI/ML', 'Web', 'Cloud'],
  },
  {
    title: 'Electronics & Communication',
    body: 'Embedded systems, IoT, signal processing, and communication technologies.',
    tags: ['IoT', 'VLSI', 'DSP'],
  },
  {
    title: 'Mechanical Engineering',
    body: 'Design, manufacturing, thermal systems, and hands-on lab practice.',
    tags: ['CAD', 'Thermal', 'Production'],
  },
  {
    title: 'Civil Engineering',
    body: 'Structures, surveying, transportation, and sustainable construction.',
    tags: ['Structures', 'Survey', 'Sustainability'],
  },
  {
    title: 'Electrical Engineering',
    body: 'Power systems, machines, renewable energy, and control systems.',
    tags: ['Power', 'Renewables', 'Control'],
  },
  {
    title: 'Science & Humanities',
    body: 'Mathematics, physics, communication, and foundational skills.',
    tags: ['Math', 'Physics', 'Soft skills'],
  },
]

export function DepartmentsPage() {
  return (
    <section className="page">
      <div className="container">
        <div className="page-head">
          <h1 className="page-title">Departments</h1>
          <p className="page-subtitle">
            Add faculty profiles, labs, and syllabus links for each department.
          </p>
        </div>

        <div className="grid-3">
          {departments.map((d) => (
            <div key={d.title} className="card">
              <div className="card-title">{d.title}</div>
              <div className="card-body">{d.body}</div>
              <div className="chip-row" aria-label="Department focus areas">
                {d.tags.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="section-spacer" />

        <div className="card callout">
          <div>
            <div className="card-title">Need details for a specific program?</div>
            <div className="card-body">
              Share course structure, eligibility, and lab facilities on each department page (you
              can extend routing later).
            </div>
          </div>
          <div className="callout-actions">
            <Link className="btn btn-primary" to={site.links.contact}>
              Contact us
            </Link>
            <Link className="btn btn-ghost" to={site.links.admissions}>
              Admissions
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

