const recommendations = [
  {
    name: 'Prashant Maurya',
    role: 'Co-Founder & CEO',
    company: 'Spheron Network',
    text: 'I’ve had the pleasure of working with Nitin for over 4 years at Spheron, where he’s been an exceptional Front-End Engineer and an even better teammate. From crafting intuitive, high-performance UIs to solving complex technical challenges, Nitin consistently delivered quality, reliability, and attention to detail. He’s been the go-to person for tricky UI problems, a mentor to new engineers, and a driving force behind some of our most impactful product releases. If you’re looking for someone who blends deep technical expertise with collaboration and ownership, Nitin is that person. Any team would be lucky to have him.',
    linkedinUrl: 'https://linkedin.com/in/techprashantmaurya',
    image: '/prashant-maurya.jpg',
  },
]

const Recommendations = () => {
  return (
    <section id="recommendations" className="section paper-2" aria-labelledby="recommendations-title">
      <div className="container cols">
        <div className="col-wide section-head">
          <h2 id="recommendations-title">Recommendations</h2>
          <p className="lead">Here’s what colleagues have to say about working with me.</p>
        </div>

        {recommendations.map((recommendation) => (
          <figure key={recommendation.name} className="quote">
            <img
              className="quote__portrait"
              src={recommendation.image}
              alt={recommendation.name}
              width={480}
              height={480}
              loading="lazy"
              decoding="async"
            />
            <blockquote>“{recommendation.text}”</blockquote>
            <figcaption>
              <span className="quote__name">{recommendation.name}</span>
              <span className="label">
                {recommendation.role}, {recommendation.company}
              </span>
              <a className="link" href={recommendation.linkedinUrl} target="_blank" rel="noopener noreferrer">
                View profile on LinkedIn
              </a>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export default Recommendations
