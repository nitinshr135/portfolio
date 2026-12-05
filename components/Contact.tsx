'use client'

import { useState } from 'react'
import emailjs from '@emailjs/browser'

const CONTACT_EMAIL = 'nitinshr135@gmail.com'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error' | 'mailto'>('idle')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

    // Without EmailJS keys nothing can be sent from the page, so hand the message to the
    // visitor's own email app, filled in and addressed. It is not reported as sent.
    if (!serviceId || !templateId || !publicKey) {
      const body = `${formData.message}\n\n${formData.name}\n${formData.email}`
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(body)}`
      setSubmitStatus('mailto')
      setIsSubmitting(false)
      return
    }

    try {
      const result = await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_name: 'Nitin Sharma'
        },
        { publicKey }
      )

      if (result.status === 200) {
        setSubmitStatus('success')
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('EmailJS error:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      label: 'Email',
      value: 'nitinshr135@gmail.com',
      link: 'mailto:nitinshr135@gmail.com'
    },
    {
      label: 'Phone',
      value: '+91 9851058544',
      link: 'tel:+919851058544'
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/nitinshr135',
      link: 'https://www.linkedin.com/in/nitinshr135'
    },
    {
      label: 'GitHub',
      value: 'github.com/nitinshr135',
      link: 'https://github.com/nitinshr135'
    },
    {
      label: 'Resume',
      value: 'Download PDF',
      link: '/Nitin-Sharma-Resume.pdf'
    },
    {
      label: 'Location',
      value: 'India',
      link: null
    }
  ]

  return (
    <section id="contact" className="section section--l field-panel" aria-labelledby="contact-title">
      <div className="container cols">
        <div className="contact__info">
          <div className="section-head">
            <h2 id="contact-title">Get in touch</h2>
            <p className="lead">
              I’m always open to discussing new opportunities, interesting projects, or just having a chat about
              technology and innovation.
            </p>
          </div>

          <div>
            <h3>Let’s connect</h3>
            <dl className="details">
              {contactInfo.map((info) => (
                <div key={info.label} className="details__row">
                  <dt>{info.label}</dt>
                  <dd>
                    {info.link ? (
                      <a
                        className="link"
                        href={info.link}
                        download={info.link.endsWith('.pdf') ? 'Nitin-Sharma-Resume.pdf' : undefined}
                        target={info.link.startsWith('http') ? '_blank' : undefined}
                        rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {info.value}
                      </a>
                    ) : (
                      info.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3>Current status</h3>
            <ul className="status-list">
              <li>Available for new opportunities</li>
              <li>Open to remote work</li>
              <li>Interested in full stack and AI roles as a Senior Software Engineer</li>
            </ul>
          </div>
        </div>

        <div className="contact__form">
          <h3>Send a message</h3>
          <form onSubmit={handleSubmit} className="form">
            <div className="form__row">
              <div className="input">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Your name"
                />
              </div>
              <div className="input">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  inputMode="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
            <div className="input">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
                placeholder="What’s this about?"
              />
            </div>
            <div className="input">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleInputChange}
                required
                placeholder="Tell me about your project or opportunity…"
              ></textarea>
            </div>

            <div>
              <button type="submit" className="btn" disabled={isSubmitting} aria-busy={isSubmitting}>
                {isSubmitting ? 'Sending…' : 'Send message'}
              </button>
            </div>

            <p className="form__status" role="status" aria-live="polite">
              {submitStatus === 'success' && 'Message sent. I’ll get back to you soon.'}
              {submitStatus === 'mailto' && (
                <>
                  Your email app should open with this message ready to send. If it doesn’t, write to{' '}
                  <a className="link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
                </>
              )}
              {submitStatus === 'error' && (
                <>
                  That didn’t go through, so the message wasn’t sent. Try again, or write to{' '}
                  <a className="link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
                </>
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
