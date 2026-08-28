import React, { useEffect, useMemo, useState } from 'react';
import BrushStroke from '../components/background/BrushStroke';
import InkSplash from '../components/background/InkSplash';
import MangaLoader from './MangaLoader';
import MangaContactForm from './MangaContactForm';
import { abilities, certificates, profile, projects, socialLinks } from './portfolioData';
import { techIcons } from './techIcons';

const socialIconPaths = {
  github: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  linkedin: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  facebook: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
  instagram: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z',
};

const SocialIcon = ({ id }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d={socialIconPaths[id]} /></svg>
);

const heroSocials = socialLinks.filter((link) => link.href);

/* Build a flat list of unique skills, each carrying its category label from
   the first ability group it appears in. */
const skillCards = (() => {
  const seen = new Set();
  const cards = [];
  const categoryLabels = {
    FRONTEND: 'Frontend Web',
    BACKEND: 'Backend',
    MOBILE: 'Mobile Dev',
    LANGUAGES: 'Programming',
    TOOLS: 'Dev Tools',
    'AI AGENTS': 'AI Tools',
  };
  abilities.forEach((ability) => {
    ability.skills.forEach((name) => {
      if (!seen.has(name)) {
        seen.add(name);
        cards.push({ name, category: categoryLabels[ability.type] || ability.type });
      }
    });
  });
  return cards;
})();

const INITIAL_VISIBLE = 8;

const TechMark = ({ name }) => {
  const icon = techIcons[name];
  if (!icon) return <span className="tech-mark tech-mark--letters" aria-hidden="true">{name.split(' ').map((word) => word[0]).join('').slice(0, 2)}</span>;
  return <svg className="tech-mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d={icon.path} /></svg>;
};

const SkillGrid = () => {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? skillCards : skillCards.slice(0, INITIAL_VISIBLE);
  const remaining = skillCards.length - INITIAL_VISIBLE;

  return <>
    <div className="skill-grid-v2">
      {visible.map((skill, index) => {
        const isExtra = index >= INITIAL_VISIBLE;
        return (
          <div
            className={`skill-card-v2${isExtra ? ' skill-card-reveal' : ''}`}
            key={skill.name}
            style={{
              '--tech-hex': techIcons[skill.name] ? techIcons[skill.name].hex : 'var(--manga-red)',
              ...(isExtra ? { animationDelay: `${(index - INITIAL_VISIBLE) * 45}ms` } : {}),
            }}
          >
            <span className="skill-card-icon">
              <TechMark name={skill.name} />
            </span>
            <div className="skill-card-info">
              <b>{skill.name.toUpperCase()}</b>
              <span className="skill-card-cat">{skill.category}</span>
            </div>
          </div>
        );
      })}
    </div>
    {remaining > 0 || expanded ? (
      <button
        type="button"
        className="skill-toggle-btn"
        onClick={() => setExpanded((v) => !v)}
      >
        <span className="toggle-diamond" aria-hidden="true">◇</span>
        {expanded ? 'SHOW LESS' : `VIEW ALL SKILLS (${remaining} MORE)`}
        <span className="toggle-diamond" aria-hidden="true">◇</span>
      </button>
    ) : null}
  </>;
};

const navigation = [['about', 'ABOUT', '02'], ['projects', 'PROJECTS', '03'], ['skills', 'SKILLS', '04'], ['certificates', 'CERTIFICATES', '05'], ['contact', 'CONTACT', 'F']];
const scrollToSection = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

const ChapterHeading = ({ eyebrow, title, note }) => (
  <header className="chapter-heading reveal-panel" data-reveal="up">
    <InkSplash />
    <BrushStroke className="chapter-heading__brush" />
    <p>{eyebrow}</p>
    <h2>{title}</h2>
    {note && <span className="heading-note">{note}</span>}
  </header>
);

const ProjectCredits = ({ project }) => project.role ? <dl className="project-credits">
  <div><dt>MY ROLE</dt><dd>{project.role}</dd></div>
  {project.partner ? <div><dt>PARTNER</dt><dd>{project.partner.role} · {project.partner.name}</dd></div> : null}
</dl> : null;

const ProjectChapter = ({ project, index, onOpenChapter }) => <article className={`project-chapter project-${project.id} reveal-panel ${index % 2 ? 'reverse' : ''}`} data-reveal={index % 2 ? 'right' : 'left'} data-sound="CLICK!">
  <div className="chapter-visual">
    <img src={project.image} loading="lazy" alt={`${project.title} preview`} />
    <div className="chapter-number"><span>PROJECT</span><b>#{project.id}</b></div>
    <button type="button" className="chapter-view" onClick={() => onOpenChapter(project)} aria-label={`View images for ${project.title}`}>VIEW PROJECTS →</button>
  </div>
  <div className="chapter-copy">
    <span className="chapter-kicker">PROJECT #{project.id}</span>
    <h3>{project.title}</h3>
    <p>{project.description}</p>
    <ProjectCredits project={project} />
    <div className="tech-list">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
    <p className="chapter-status"><i /> STATUS: {project.status}</p>
  </div>
</article>;

const ProjectGallery = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return undefined;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => { if (event.key === 'Escape') onClose(); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;
  const gallery = project.gallery?.length
    ? project.gallery
    : [{ src: project.image, alt: `${project.title} interface` }];

  return <div className="project-gallery-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="project-gallery" role="dialog" aria-modal="true" aria-labelledby={`gallery-${project.id}-title`}>
      <button type="button" className="gallery-close" onClick={onClose} aria-label="Close project chapter">CLOSE ×</button>
      <header className="gallery-header">
        <p>PROJECT #{project.id} · IMAGE ARCHIVE</p>
        <h2 id={`gallery-${project.id}-title`}>{project.title}</h2>
        <p className="gallery-description">{project.description}</p>
        <ProjectCredits project={project} />
      </header>
      <div className={`gallery-grid ${gallery.length === 1 ? 'single' : ''}`}>
        {gallery.map((image, index) => <figure key={image.src}>
          <img src={image.src} alt={image.alt} />
          <figcaption>PAGE {String(index + 1).padStart(2, '0')}</figcaption>
        </figure>)}
      </div>
    </section>
  </div>;
};

/* Certificate art falls back to a drawn seal when the image file is absent,
   so the section still reads correctly before real scans are dropped in. */
const CertificateArt = ({ certificate }) => {
  const [failed, setFailed] = useState(!certificate.image);

  if (failed) return <span className="certificate-seal" aria-hidden="true">
    <b>{certificate.issuer.replace(/[^A-Za-z ]/g, '').split(' ').filter(Boolean).slice(0, 2).map((word) => word[0]).join('').toUpperCase()}</b>
    <em>CERTIFICATE</em>
    <small>{certificate.date}</small>
  </span>;

  return <img
    src={certificate.image}
    alt={`${certificate.title} certificate issued by ${certificate.issuer}`}
    loading="lazy"
    onError={() => setFailed(true)}
  />;
};

const CertificateCard = ({ certificate, onOpen }) => <article className="certificate-card reveal-panel" data-reveal="up">
  <button
    type="button"
    className="certificate-frame"
    onClick={() => onOpen(certificate)}
    aria-label={`View the ${certificate.title} certificate`}
  >
    <CertificateArt certificate={certificate} />
    <span className="certificate-zoom" aria-hidden="true">VIEW ⤢</span>
  </button>
  <div className="certificate-body">
    <p className="certificate-issuer">{certificate.issuer} · {certificate.date}</p>
    <h3>{certificate.title}</h3>
    <p className="certificate-summary">{certificate.summary}</p>
    {certificate.url && <a className="certificate-verify" href={certificate.url} target="_blank" rel="noreferrer">VERIFY CREDENTIAL <span aria-hidden="true">↗</span></a>}
  </div>
</article>;

const CertificateViewer = ({ certificate, onClose }) => {
  useEffect(() => {
    if (!certificate) return undefined;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => { if (event.key === 'Escape') onClose(); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  return <div className="project-gallery-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="project-gallery certificate-viewer" role="dialog" aria-modal="true" aria-labelledby={`certificate-${certificate.id}-title`}>
      <button type="button" className="gallery-close" onClick={onClose} aria-label="Close certificate">CLOSE ×</button>
      <header className="gallery-header">
        <p>CERTIFICATE #{certificate.id} · {certificate.issuer}</p>
        <h2 id={`certificate-${certificate.id}-title`}>{certificate.title}</h2>
        <p className="gallery-description">{certificate.summary}</p>
      </header>
      <figure className="certificate-viewer__sheet">
        <CertificateArt certificate={certificate} />
      </figure>
      <dl className="certificate-viewer__meta">
        <div><dt>ISSUED BY</dt><dd>{certificate.issuer}</dd></div>
        <div><dt>DATE</dt><dd>{certificate.date}</dd></div>
        <div><dt>CREDENTIAL ID</dt><dd>{certificate.credentialId}</dd></div>
        <div><dt>COVERED</dt><dd>{certificate.skills.join(' · ')}</dd></div>
      </dl>
      {certificate.url && <a className="ink-button red-button certificate-viewer__verify" href={certificate.url} target="_blank" rel="noreferrer">VERIFY CREDENTIAL <span aria-hidden="true">↗</span></a>}
    </section>
  </div>;
};

export const MangaPortfolio = () => {
  const [introDone, setIntroDone] = useState(() => { try { return window.sessionStorage.getItem('da-manga-intro-seen') === 'true'; } catch { return false; } });
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [showTop, setShowTop] = useState(false);
  const [showScrollCue, setShowScrollCue] = useState(true);
  const [turning, setTurning] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const featured = useMemo(() => projects[0], []);

  useEffect(() => {
    const activeObserver = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-32% 0px -58% 0px' });
    const panelObserver = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-revealed'); panelObserver.unobserve(entry.target); } }), { threshold: .1 });
    ['home', ...navigation.map(([id]) => id)].forEach((id) => { const element = document.getElementById(id); if (element) activeObserver.observe(element); });
    document.querySelectorAll('.reveal-panel').forEach((element) => panelObserver.observe(element));
    let scrollFrame = 0;
    const updateScrollEffects = () => {
      scrollFrame = 0;
      setShowTop(window.scrollY > 650);
      setShowScrollCue(window.scrollY < 80);
    };
    const onScroll = () => {
      if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScrollEffects);
    };
    updateScrollEffects();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { activeObserver.disconnect(); panelObserver.disconnect(); window.removeEventListener('scroll', onScroll); if (scrollFrame) window.cancelAnimationFrame(scrollFrame); };
  }, []);

  const goTo = (id) => { setMenuOpen(false); setTurning(true); window.setTimeout(() => setTurning(false), 440); scrollToSection(id); };
  return <div className={`manga-site${introDone ? ' is-ready' : ''}`}>
    {!introDone && <MangaLoader onComplete={() => setIntroDone(true)} />}
    <div className={turning ? 'turn-flash active' : 'turn-flash'} aria-hidden="true" />
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="manga-nav"><a href="#home" className="manga-brand" onClick={(event) => { event.preventDefault(); goTo('home'); }}>DA <span>{'//'}</span> PORTFOLIO</a><button className="manga-menu" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label="Toggle navigation"><span /><span /><span /></button><nav className={menuOpen ? 'manga-nav-links open' : 'manga-nav-links'} aria-label="Primary navigation">{navigation.map(([id, label]) => <a href={`#${id}`} key={id} className={active === id ? 'active' : ''} onClick={(event) => { event.preventDefault(); goTo(id); }}>{label}</a>)}</nav></header>

    <main id="main-content">
      <section id="home" className="manga-hero"><div className="hero-copy"><h1>HI,<br />I'M <em>DOMINGO<br />ANCOG.</em></h1><h2>WEB<br />DEVELOPER.</h2><p className="hero-description">I build modern web applications, information systems, and digital experiences focused on functionality, usability, and clean design.</p><div className="hero-actions"><button className="ink-button red-button" onClick={() => goTo('projects')}>EXPLORE MY WORK <span>→</span></button><button className="ink-button" onClick={() => goTo('about')}>ABOUT ME</button><a className="ink-button" href={profile.resume} target="_blank" rel="noreferrer noopener">RESUME</a></div><ul className="hero-socials">{heroSocials.map((link) => <li key={link.id}><a href={link.href} target="_blank" rel="noreferrer noopener" aria-label={link.label} title={link.label}><SocialIcon id={link.id} /></a></li>)}</ul></div><div className="character-panel"><div className="speech-bubble speech-hero">“Let’s build something great.”</div><img src={`${process.env.PUBLIC_URL}/domingo.png`} alt="Animated portrait of Domingo E. Ancog Jr." width="580" height="724" /></div><p className={`continue-note${showScrollCue ? '' : ' is-hidden'}`}>SCROLL TO CONTINUE <span>↓</span></p></section>

      <section id="about" className="manga-section section-paper">
        <div className="section-wrap">
          <ChapterHeading eyebrow="About" title="Learning by building." note="CLICK" />

          <div className="about-spread">
            {/* Profile Image Panel */}
            <div className="about-image-panel reveal-panel" data-reveal="left">
              <div className="about-image-frame">
                <img
                  src={`${process.env.PUBLIC_URL}/domingo-ancog-jr.png`}
                  alt="Domingo Ancog Jr."
                  loading="lazy"
                />
              </div>
              <div className="about-image-nameplate">
                <strong>{profile.name}</strong>
                <span>{profile.role}</span>
              </div>
            </div>

            {/* Main Content Panel */}
            <div className="about-content-col">
              <article className="about-main-panel reveal-panel">
                <p className="panel-label">ABOUT ME</p>
                <p>I'm a 4th year IT student from PHINMA Cagayan de Oro College building web and system solutions that people can actually use. My approach connects thoughtful UI/UX with the structure behind it: solid data, clear flows, and code that is built to evolve.</p>
              </article>

              <div className="identity-panels reveal-panel">
                {[['ROLE', profile.role], ['LOCATION', profile.location], ['FOCUS', 'Web Applications · Information Systems · Mobile Applications'], ['STATUS', 'Available for opportunities']].map(([label, value]) => (
                  <div key={label}><span>{label}</span><strong>{value}</strong></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="manga-section section-ink">
        <div className="section-wrap">
          <ChapterHeading eyebrow="SELECTED WORKS" title="BUILT PROJECTS" note="CODE!" />
          <article className="featured-spread reveal-panel" data-reveal="up" data-sound="WHOOSH">
            <div className="featured-image"><img src={featured.image} alt={`${featured.title} interface`} loading="lazy" /><span>PROJECT #001</span></div>
            <div className="featured-copy">
              <p>FEATURED PROJECT · #001</p>
              <h3>{featured.title}<BrushStroke className="featured-heading-brush" /></h3>
              <ul>{featured.features.map((feature) => <li key={feature}>› {feature}</li>)}</ul>
              <button type="button" className="ink-button light-button" onClick={() => setSelectedProject(featured)}>VIEW PROJECTS →</button>
            </div>
          </article>
          <div className="project-chapters">{projects.map((project, index) => <ProjectChapter key={project.id} project={project} index={index} onOpenChapter={setSelectedProject} />)}</div>
        </div>
      </section>

      <section id="skills" className="manga-section section-paper">
        <div className="section-wrap">
          <ChapterHeading eyebrow="TOOLS" title="Tools I work with." note="LEVEL UP!" />
          <SkillGrid />
        </div>
      </section>

      <section id="certificates" className="manga-section section-gray">
        <div className="section-wrap">
          <ChapterHeading eyebrow="LEARNING &amp; CERTIFICATES" title="Building knowledge alongside experience." note="CERTIFIED!" />
          <div className="ongoing-certificates-box reveal-panel">
            <div className="ongoing-badge">STATUS: IN PROGRESS</div>
            <h3>Certificates &amp; Certifications Ongoing</h3>
            <p>Currently completing relevant industry certifications and training courses. Updates will be displayed here upon completion.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="manga-section section-paper">
        <div className="section-wrap">
          <div className="contact-label-tag">CONTACT</div>

          <div className="contact-spread-v2">
            {/* Left — Copy + CTA + Socials */}
            <div className="contact-copy-v2 reveal-panel" data-reveal="left">
              <h2 className="contact-heading-v2">LET'S BUILD<br /><em>SOMETHING TOGETHER</em></h2>
              <p className="contact-desc-v2">Have a project in mind, an opportunity to discuss, or just want to connect? Send me a message or find me on social media!</p>
              <ul className="contact-socials-v2">
                {heroSocials.filter(l => ['github','linkedin','instagram'].includes(l.id)).map((link) => (
                  <li key={link.id}>
                    <a href={link.href} target="_blank" rel="noreferrer noopener" aria-label={link.label} title={link.label}>
                      <SocialIcon id={link.id} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right — Form panel */}
            <div className="contact-form-v2 reveal-panel" data-reveal="right">
              <div className="form-panel-dots" aria-hidden="true">
                <span /><span /><span />
              </div>
              <MangaContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
    <ProjectGallery project={selectedProject} onClose={() => setSelectedProject(null)} />
    <CertificateViewer certificate={selectedCertificate} onClose={() => setSelectedCertificate(null)} />
    <footer className="manga-footer"><div><b>DOMINGO E. ANCOG JR.</b><span>WEB DEVELOPER</span></div><small>© 2026 · TO BE CONTINUED...</small></footer>
    <button className={showTop ? 'return-button visible' : 'return-button'} onClick={() => goTo('home')}>↑ RETURN TO TOP</button>
  </div>;
};

export default MangaPortfolio;
