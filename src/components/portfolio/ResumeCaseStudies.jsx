const cases = [
  { name: 'TalentOS', org: 'Product case study', category: 'Enterprise HR Management Platform', scope: 'People operations · Recruitment · Payroll · HR intelligence', href: '/case-studies/talentos/' },
  { name: 'NexStock', org: 'BLJ Tech Geeks', category: 'Inventory & Warehouse Management', scope: 'Stock visibility · Warehouse operations · Procurement', href: '/case-studies/nexstock/' },
  { name: 'NexTrack', org: 'BLJ Tech Geeks', category: 'Project & Issue Management', scope: 'Kanban workflows · Sprint planning · Issue collaboration', href: '/case-studies/nextrack/' },
  { name: 'VisaMate AI', org: 'BLJ Tech Geeks', category: 'Immigration Platform', scope: 'Application journeys · Document workflows · AI-assisted guidance', href: '/case-studies/visamate-ai/' },
  { name: '3M', org: 'ennVee Solutions', category: 'Enterprise client project', scope: 'Frontend implementation · Responsive experience', image: '3m_preview.png' },
  { name: '7-Eleven', org: 'ennVee Solutions', category: 'Enterprise client project', scope: 'Frontend implementation · Responsive experience', image: '7-Eleven_Preview.png' },
  { name: 'Applied', org: 'ennVee Solutions', category: 'Enterprise client project', scope: 'Frontend implementation · Responsive experience', image: 'applied_preview.png' },
  { name: 'Capital', org: 'ennVee Solutions', category: 'Enterprise client project', scope: 'Frontend implementation · Responsive experience', image: 'capital_preview.png' },
  { name: 'Clarity', org: 'ennVee Solutions', category: 'Enterprise client project', scope: 'Frontend implementation · Responsive experience', image: 'Clarity_preview.png' },
  { name: 'Dienst', org: 'ennVee Solutions', category: 'Enterprise client project', scope: 'Frontend implementation · Responsive experience', image: 'Dienst_preview.png' },
  { name: 'DNB', org: 'ennVee Solutions', category: 'Enterprise client project', scope: 'Frontend implementation · Responsive experience', image: 'dnb_preview.png' },
  { name: 'Ledios', org: 'ennVee Solutions', category: 'Enterprise client project', scope: 'Frontend implementation · Responsive experience', image: 'ledios_preview.png' },
  { name: 'Methodist', org: 'ennVee Solutions', category: 'Enterprise client project', scope: 'Frontend implementation · Responsive experience', image: 'Methodist_Preview.png' }
];

export default function ResumeCaseStudies() {
  return (
    <section className="resume-cases" id="case-studies" aria-labelledby="resume-cases-title">
      <div className="section-index">04 / RESUME PROJECTS</div>
      <div className="resume-cases__heading">
        <div>
          <h2 id="resume-cases-title">Selected product work.<br /><em>Explore the case studies.</em></h2>
          <p>Explore selected product case studies and implementation details from my frontend work. Additional professional projects are listed below.</p>
        </div>
        <span className="resume-cases__count">{String(cases.length).padStart(2, '0')} <small>PROJECTS</small></span>
      </div>
      <div className="resume-cases__grid">
        {cases.map((item, index) => (
          <article className={`resume-case ${item.href ? 'resume-case--featured' : ''}`} key={item.name}>
            <div className={`resume-case__visual resume-case__visual--${index % 4}`}>
              {item.image ? (
                <img
                  className="resume-case__thumbnail"
                  src={`/src/assets/images/preview/${item.image}`}
                  alt={`${item.name} project interface preview`}
                  loading="lazy"
                />
              ) : (
                <>
                  <span className="resume-case__number">0{index + 1}</span>
                  <div className="resume-case__monogram">{item.name.slice(0, 2).toUpperCase()}</div>
                  <span className="resume-case__placeholder">OPEN CASE STUDY</span>
                </>
              )}
            </div>
            <div className="resume-case__body">
              <span className="resume-case__org">{item.org}</span>
              <h3>{item.name}</h3>
              <p>{item.category}</p>
              <small>{item.scope}</small>
              {item.href ? (
                <a className="resume-case__status" href={item.href}>Read case study <span>↗</span></a>
              ) : (
                <div className="resume-case__status">Project overview <span>↗</span></div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
