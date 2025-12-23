import { Link } from 'react-router-dom'
import { site } from '../content/site'

const steps = [
  { title: 'Check eligibility', body: 'Verify program requirements and accepted entrance exams.' },
  { title: 'Prepare documents', body: 'Marksheets, ID proof, photos, and any reservation certificates.' },
  { title: 'Apply online', body: 'Fill the application form and upload required documents.' },
  { title: 'Counseling & admission', body: 'Attend counseling, confirm seat, and complete fee payment.' },
]

const faqs = [
  {
    q: 'What programs are available?',
    a: 'List UG/PG programs here (B.E./B.Tech, M.E./M.Tech, Diploma, etc.).',
  },
  {
    q: 'Which entrance exams are accepted?',
    a: 'Add accepted exams and cut-off details here (if applicable).',
  },
  {
    q: 'Do you offer scholarships?',
    a: 'Add scholarship categories, eligibility, and contact details here.',
  },
]

export function AdmissionsPage() {
  return (
    <section className="page">
      <div className="container">
        <div className="page-head">
          <h1 className="page-title">Admissions</h1>
          <p className="page-subtitle">
            Everything you need to apply to {site.name}. Replace the placeholders with your official
            process, key dates, and links.
          </p>
        </div>

        <div className="card callout">
          <div>
            <div className="card-title">Admissions are open</div>
            <div className="card-body">
              Add your application URL, deadlines, and helpline details.
            </div>
          </div>
          <div className="callout-actions">
            <Link className="btn btn-primary" to={site.links.contact}>
              Contact admissions
            </Link>
            <a className="btn btn-ghost" href="https://example.com" target="_blank" rel="noreferrer">
              Application link
            </a>
          </div>
        </div>

        <div className="section-spacer" />

        <div className="section-head">
          <h2 className="section-title">How to apply</h2>
          <p className="section-subtitle">A simple 4-step process students can follow.</p>
        </div>

        <div className="grid-4">
          {steps.map((s, idx) => (
            <div key={s.title} className="card">
              <div className="card-kicker">Step {idx + 1}</div>
              <div className="card-title">{s.title}</div>
              <div className="card-body">{s.body}</div>
            </div>
          ))}
        </div>

        <div className="section-spacer" />

        <div className="section-head">
          <h2 className="section-title">FAQ</h2>
          <p className="section-subtitle">Common questions from applicants and parents.</p>
        </div>

        <div className="stack">
          {faqs.map((f) => (
            <details key={f.q} className="accordion">
              <summary className="accordion-summary">{f.q}</summary>
              <div className="accordion-body">{f.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

