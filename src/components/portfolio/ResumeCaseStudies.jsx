const cases = [
  { name: 'TalentOS', org: 'Bounteous x Accolite', category: 'Enterprise HR Management', scope: 'Employee lifecycle workflows · HR administration dashboards' },
  { name: 'NexStock', org: 'Bounteous x Accolite', category: 'Inventory & Warehouse Management', scope: 'Stock visibility · Warehouse operational dashboards' },
  { name: 'FlowTrack', org: 'BLJ Tech Geeks', category: 'Project Management', scope: 'Task tracking · Team coordination interfaces' },
  { name: 'VisaMate AI', org: 'BLJ Tech Geeks', category: 'Immigration Platform', scope: 'Application journeys · Document workflows · AI-assisted guidance', href: '/case-studies/visamate-ai/' },
  { name: 'ILMS', org: 'ennVee Solutions', category: 'Warehouse Management & Scanner Application', scope: 'Warehouse operations · Scanner-device application · Oracle EBS' },
  { name: 'Nemko', org: 'ennVee Solutions', category: 'Project, Leave & Timesheet Platform', scope: 'Project management · Leave management · Timesheets · Oracle NetSuite' },
  { name: 'Ava Care', org: 'ennVee Solutions', category: 'Sales Order Application', scope: 'Sales order frontend · Oracle Fusion' },
  { name: 'Berar Finance', org: 'ennVee Solutions', category: 'Accounting Management', scope: 'Accounting workflows · Oracle NetSuite' }
];

export default function ResumeCaseStudies() {
  return (
    <section className="resume-cases" id="case-studies" aria-labelledby="resume-cases-title">
      <div className="section-index">04 / RESUME PROJECTS</div>
      <div className="resume-cases__heading">
        <div>
          <h2 id="resume-cases-title">Selected product work.<br /><em>Case studies coming soon.</em></h2>
          <p>These are project placeholders based on the professional experience listed in my resume. Detailed problem framing, research, design process, individual contribution, screens, and outcomes will be added after case-study preparation.</p>
        </div>
        <span className="resume-cases__count">08 <small>PROJECTS</small></span>
      </div>
      <div className="resume-cases__grid">
        {cases.map((item, index) => (
          <article className={`resume-case ${item.href ? 'resume-case--featured' : ''}`} key={item.name}>
            <div className={`resume-case__visual resume-case__visual--${index % 4}`}>
              <span className="resume-case__number">0{index + 1}</span>
              <div className="resume-case__monogram">{item.name.slice(0, 2).toUpperCase()}</div>
              <span className="resume-case__placeholder">CASE STUDY PLACEHOLDER</span>
            </div>
            <div className="resume-case__body">
              <span className="resume-case__org">{item.org}</span>
              <h3>{item.name}</h3>
              <p>{item.category}</p>
              <small>{item.scope}</small>
              {item.href ? (
                <a className="resume-case__status" href={item.href}>Read case study <span>↗</span></a>
              ) : (
                <div className="resume-case__status">Detailed case study coming soon <span>↗</span></div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
