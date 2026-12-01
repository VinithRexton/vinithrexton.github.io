const roles = [
  {
    company: 'Bounteous x Accolite',
    role: 'Lead Software Engineer (Product Design & UI Lead)',
    period: 'Oct 2025 — Present',
    details: [
      'Lead a cross-functional team of 5+ designers and 5+ developers, owning UX architecture, design-to-development handoffs, and UI release standards.',
      'Architect employee lifecycle workflows and HR administration dashboards for TalentOS, plus stock-visibility and warehouse operational dashboards for NexStock.',
      'Establish modular UI patterns and shared design-system governance, with reusable component documentation in Storybook.',
      'Audit user flows and frontend builds for responsive behavior, WCAG accessibility, and visual consistency across APAC and European markets; contributed to six production launches with zero P1/P2 incidents.'
    ]
  },
  {
    company: 'BLJ Tech Geeks',
    role: 'Software Engineer (UI/UX & Frontend)',
    period: 'Oct 2024 — Oct 2025',
    details: [
      'Directed frontend implementation across the project team, mentoring UI developers on code quality standards, feasibility, and delivery planning.',
      'Built task-tracking workflows and team coordination interfaces for FlowTrack; contributed to application journeys, document workflows, and AI-assisted guidance interfaces for VisaMate AI.',
      'Translated UX concepts into responsive, accessible production interfaces using HTML5, CSS3/SCSS, JavaScript, and jQuery.'
    ]
  },
  {
    company: 'ennVee Solutions Pvt. Ltd.',
    role: 'UI/UX Designer & Frontend Developer',
    period: 'Apr 2021 — Oct 2024',
    details: [
      'Delivered 10+ enterprise web and mobile applications across CRM, sales, accounting, and operations, partnering with stakeholders from discovery through deployment.',
      'Designed and developed ILMS (Oracle EBS), Nemko (Oracle NetSuite), Ava Care (Oracle Fusion), and Berar Finance (Oracle NetSuite).',
      'Created 100+ wireframes and interactive prototypes in Figma, Axure RP, and Sketch; conducted usability testing with 50+ users.'
    ]
  }
];

export default function Experience() {
  return (
    <section className="experience-section" id="experience" aria-labelledby="experience-title">
      <div className="section-index">02 / PROFESSIONAL EXPERIENCE</div>
      <div className="experience-heading">
        <h2 id="experience-title">Design leadership.<br /><em>Engineering delivery.</em></h2>
        <p>Professional experience across enterprise product design, UX architecture, frontend implementation, and cross-functional team leadership.</p>
      </div>
      <div className="experience-list">
        {roles.map((role, index) => (
          <article className="experience-item" key={role.company}>
            <span className="experience-item__index">0{index + 1}</span>
            <div className="experience-item__content">
              <div className="experience-item__top">
                <div><h3>{role.role}</h3><p>{role.company}</p></div>
                <time>{role.period}</time>
              </div>
              <ul>{role.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
