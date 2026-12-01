const socialLinks = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/vinith-rexton-p-2968371b2/' },
  { label: 'GitHub', href: 'https://github.com/VinithRexton' },
  { label: 'Email', href: 'mailto:vinithuiux@gmail.com' },
];

export default function Hero() {
  return (
    <section className="hero-section" id="top" aria-labelledby="hero-title">
      <div className="hero-copy" id="about">
        <div className="eyebrow"><span className="eyebrow__dot" /> Senior Product Designer <span className="eyebrow__divider">/</span> UX Architect <span className="eyebrow__divider">/</span> Chennai, India</div>
        <p className="hero-kicker">Hello, I’m Vinith Rexton P.</p>
        <h1 id="hero-title">I shape enterprise products through <em>design and engineering.</em></h1>
        <p className="hero-description">
          I’m a product design and frontend engineering leader with 5+ years of experience shaping enterprise web applications — from user requirements and UX architecture to interaction design, design systems, and production code.
        </p>
        <div className="hero-actions">
          <a className="button button--primary" href="#work">Explore selected work <span aria-hidden="true">↗</span></a>
          <a className="button button--secondary" href="mailto:vinithuiux@gmail.com">Get in touch <span aria-hidden="true">↗</span></a>
        </div>
        <div className="hero-socials" aria-label="Social links">
          {socialLinks.map((link) => (
            <a key={link.label} href={link.href} target={link.href.startsWith('mailto:') ? undefined : '_blank'} rel={link.href.startsWith('mailto:') ? undefined : 'noreferrer'}>{link.label}<span aria-hidden="true">↗</span></a>
          ))}
        </div>
      </div>

      <div className="hero-visual" aria-label="Portrait of Vinith Rexton P.">
        <div className="portrait-frame">
          <img
            className="profile-photo"
            src="https://raw.githubusercontent.com/VinithRexton/vinithrexton.github.io/main/src/assets/images/Vinith_photo.png"
            alt="Vinith Rexton P."
            loading="eager"
          />
          <div className="portrait-grid" aria-hidden="true" />
          <div className="portrait-caption"><span>VINITH REXTON P.</span><span>CHENNAI · INDIA</span></div>
        </div>
        <div className="visual-note"><span className="visual-note__line" />Design-minded. Engineering-led.</div>
      </div>

      <div className="hero-meta" aria-label="Professional highlights">
        <div><span className="meta-label">Experience</span><strong>5+ years</strong></div>
        <div><span className="meta-label">Current role</span><strong>Bounteous × Accolite</strong></div>
        <div><span className="meta-label">Focus</span><strong>UX · Design Systems · UI</strong></div>
        <a href="#expertise" className="scroll-cue"><span>Scroll to explore</span><span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}
