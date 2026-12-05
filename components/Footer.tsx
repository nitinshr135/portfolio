const links = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/nitinshr135' },
  { name: 'GitHub', href: 'https://github.com/nitinshr135' },
  { name: 'Resume', href: '/Nitin-Sharma-Resume.pdf' },
  { name: 'Email', href: 'mailto:nitinshr135@gmail.com' },
]

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <p className="footer__mast" aria-hidden="true">
          Nitin Sharma
        </p>
        <div className="footer__row">
          <ul className="footer__links">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  download={link.href.endsWith('.pdf') ? 'Nitin-Sharma-Resume.pdf' : undefined}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <small>© {currentYear} Nitin Sharma. Built with Next.js.</small>
        </div>
      </div>
    </footer>
  )
}

export default Footer
