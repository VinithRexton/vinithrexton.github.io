const education = [
  { degree: 'M.Sc. in Visual Communication', institution: 'Bharathiar University', period: '2021 — 2023', grade: 'CGPA 7.3 / 10' },
  { degree: 'B.Sc. in Visual Communication', institution: 'SRM University', period: '2018 — 2021', grade: 'CGPA 9.3 / 10' },
];

export default function Education() {
  return (
    <section className="education-section" id="education" aria-labelledby="education-title">
      <div className="section-index">06 / EDUCATION</div>
      <h2 id="education-title">Academic foundation.</h2>
      <div className="education-grid">
        {education.map((item) => (
          <article className="education-card" key={item.degree}>
            <span>{item.period}</span>
            <h3>{item.degree}</h3>
            <p>{item.institution}</p>
            <small>{item.grade}</small>
          </article>
        ))}
      </div>
    </section>
  );
}
