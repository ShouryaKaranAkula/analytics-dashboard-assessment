import { useMemo, useState } from 'react'
import { site } from '../content/site'

type FormState = {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

const initialState: FormState = {
  name: '',
  email: '',
  phone: '',
  subject: 'Admissions',
  message: '',
}

export function ContactPage() {
  const [form, setForm] = useState<FormState>(initialState)
  const [submitted, setSubmitted] = useState(false)

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`[Website] ${form.subject}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`,
    )
    return `mailto:${site.contact.email}?subject=${subject}&body=${body}`
  }, [form])

  return (
    <section className="page">
      <div className="container">
        <div className="page-head">
          <h1 className="page-title">Contact</h1>
          <p className="page-subtitle">
            Reach the {site.name} office. This form uses a mailto fallback by default—connect it to a
            backend or a form provider when you’re ready.
          </p>
        </div>

        <div className="grid-2">
          <div className="card">
            <div className="card-title">Office</div>
            <div className="card-body">
              <div className="stack-sm">
                <div>
                  <div className="muted">Address</div>
                  <div>{site.contact.addressLine1}</div>
                  <div>{site.contact.addressLine2}</div>
                </div>
                <div>
                  <div className="muted">Phone</div>
                  <a className="link" href={`tel:${site.contact.phone.replaceAll(' ', '')}`}>
                    {site.contact.phone}
                  </a>
                </div>
                <div>
                  <div className="muted">Email</div>
                  <a className="link" href={`mailto:${site.contact.email}`}>
                    {site.contact.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-title">Send a message</div>
            <div className="card-body">
              {submitted ? (
                <div className="notice success">
                  <div className="notice-title">Draft ready</div>
                  <div className="notice-body">
                    Your email app will open with a pre-filled message. If nothing happens, use the
                    contact email shown on the left.
                  </div>
                  <div className="notice-actions">
                    <a className="btn btn-primary" href={mailtoHref}>
                      Open email draft
                    </a>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() => {
                        setForm(initialState)
                        setSubmitted(false)
                      }}
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  className="form"
                  onSubmit={(e) => {
                    e.preventDefault()
                    setSubmitted(true)
                  }}
                >
                  <div className="form-row">
                    <label className="field">
                      <span className="label">Name</span>
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        placeholder="Your full name"
                      />
                    </label>
                    <label className="field">
                      <span className="label">Email</span>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                        placeholder="name@example.com"
                      />
                    </label>
                  </div>

                  <div className="form-row">
                    <label className="field">
                      <span className="label">Phone (optional)</span>
                      <input
                        value={form.phone}
                        onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                        placeholder="+91 ..."
                      />
                    </label>
                    <label className="field">
                      <span className="label">Subject</span>
                      <select
                        value={form.subject}
                        onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                      >
                        <option>Admissions</option>
                        <option>Programs</option>
                        <option>Placements</option>
                        <option>General inquiry</option>
                      </select>
                    </label>
                  </div>

                  <label className="field">
                    <span className="label">Message</span>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      placeholder="How can we help?"
                    />
                  </label>

                  <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                      Continue
                    </button>
                    <a className="btn btn-ghost" href={mailtoHref}>
                      Use email
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

