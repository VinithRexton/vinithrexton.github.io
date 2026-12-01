const expertise = [
  'UX Research', 'Information Architecture', 'User Flows', 'Wireframing & Prototyping',
  'Interaction Design', 'Figma', 'Axure RP', 'Sketch', 'Storybook',
  'React.js', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'SCSS',
  'Tailwind CSS', 'Bootstrap', 'jQuery', 'SPA / SSR', 'Redux Toolkit',
  'Jest', 'React Testing Library', 'Core Web Vitals', 'WCAG Accessibility'
];

export default function ExpertisePreview() {
  return (
    <section className="expertise-preview" id="expertise" aria-labelledby="expertise-title">
      <div className="section-index">01 / WHAT I DO</div>
      <div className="expertise-intro">
        <h2 id="expertise-title">Product thinking.<br /><em>Design-to-code delivery.</em></h2>
        <p>I connect UX research, information architecture, interaction design, design systems, and frontend engineering to make complex enterprise workflows clearer, accessible, and maintainable.</p>
      </div>
      <div className="expertise-tags" aria-label="Core technologies and practices">
        {expertise.map((skill) => <span key={skill}>{skill}</span>)}
      </div>
      <div className="coming-next"><span>02 / PROFESSIONAL WORK</span><p>Client-facing career experiences and enterprise interfaces.</p><span className="coming-next__arrow" aria-hidden="true">↘</span></div>
      <div className="contact-anchor" id="contact"><span>Have a project or opportunity in mind?</span><a href="mailto:vinithuiux@gmail.com">Let’s talk <span aria-hidden="true">↗</span></a></div>
    </section>
  );
}
