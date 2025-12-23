import { Link } from 'react-router-dom'
import { site } from '../content/site'

const sections = [
  {
    title: 'Clubs & communities',
    body: 'Technical clubs, cultural teams, entrepreneurship cell, and volunteer groups.',
  },
  {
    title: 'Sports & wellness',
    body: 'Indoor/outdoor sports, fitness facilities, and events throughout the year.',
  },
  {
    title: 'Labs & learning spaces',
    body: 'Workshops, maker spaces, computer labs, and department-specific labs.',
  },
  {
    title: 'Hostel & transport',
    body: 'Add hostel details, mess timings, rules, and transport routes here.',
  },
]

export function CampusLifePage() {
  return (
    <section className="page">
      <div className="container">
        <div className="page-head">
          <h1 className="page-title">Campus life</h1>
          <p className="page-subtitle">
            Showcase what makes student life vibrant: clubs, sports, events, facilities, and support
            systems.
          </p>
        </div>

        <div className="grid-2">
          {sections.map((s) => (
            <div key={s.title} className="card">
              <div className="card-title">{s.title}</div>
              <div className="card-body">{s.body}</div>
            </div>
          ))}
        </div>

        <div className="section-spacer" />

        <div className="card callout">
          <div>
            <div className="card-title">Have an upcoming event?</div>
            <div className="card-body">
              Add an events calendar, photo gallery, and announcements section to keep students
              updated.
            </div>
          </div>
          <div className="callout-actions">
            <Link className="btn btn-primary" to={site.links.contact}>
              Submit details
            </Link>
            <Link className="btn btn-ghost" to="/">
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

