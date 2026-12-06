const education = [
  {
    qualification: 'B.Tech in Computer Science and Engineering',
    school: 'Jalpaiguri Government Engineering College',
    score: 'CGPA 8.31/10',
    year: '2016 to 2020',
  },
  {
    qualification: '12th Standard',
    school: 'Central Board of Secondary Education',
    score: '83.4%',
    year: '2015',
  },
  {
    qualification: '10th Standard',
    school: 'Central Board of Secondary Education',
    score: '10 CGPA',
    year: '2013',
  },
]

const Education = () => {
  return (
    <section id="education" className="section section--s" aria-labelledby="education-title">
      <div className="container cols">
        <h2 id="education-title" className="col-head">
          Education
        </h2>
        <div className="col-body">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Qualification</th>
                <th scope="col">School</th>
                <th scope="col">Score</th>
                <th scope="col">Year</th>
              </tr>
            </thead>
            <tbody>
              {education.map((row) => (
                <tr key={row.qualification}>
                  <td>{row.qualification}</td>
                  <td>{row.school}</td>
                  <td className="num">{row.score}</td>
                  <td className="num">{row.year}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default Education
