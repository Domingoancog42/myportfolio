import React, { useEffect, useMemo, useState } from 'react';
import Loader from './Loader';
import Terminal from './Terminal';
import ContactForm from './ContactForm';
import { profile, projects, skillGroups, timeline } from './portfolioData';

const navItems = [['about', '01 ABOUT'], ['projects', '02 PROJECTS'], ['skills', '03 SKILLS'], ['experience', '04 EXPERIENCE'], ['contact', '05 CONTACT']];
const scrollToId = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

const Section = ({ id, label, title, dark, children }) => (
  <section id={id} className={`content-section${dark ? ' section-dark' : ''}`} aria-labelledby={`${id}-title`}>
    <div className="section-shell">
      <header className="section-heading">
        <p>{label}</p><h2 id={`${id}-title`}>{title}</h2><span className="heading-rule" aria-hidden="true" />
      </header>
      {children}
    </div>
  </section>
);

const ProjectCard = ({ project }) => (
  <article className="project-card reveal-section">
    <div className="project-image"><img src={project.image} alt={`Preview placeholder for ${project.title}`} loading="lazy" /><span>PROJECT_{project.id}</span></div>
    <div className="project-body">
      <div className="project-meta"><span>PROJECT_{project.id}</span><span className="project-status"><i /> {project.status}</span></div>
      <h3>{project.title}</h3><p>{project.description}</p>
      <div className="project-stack"><span>STACK</span><div>{project.stack.map((tech) => <b key={tech}>{tech}</b>)}</div></div>
      <div className="project-actions"><button type="button" disabled title="Add the project URL to enable this link">LIVE DEMO ↗</button><button type="button" disabled title="Add the repository URL to enable this link">SOURCE CODE ↗</button></div>
    </div>
  </article>
);

export const Portfolio = () => {
  const [introComplete, setIntroComplete] = useState(() => {
    try { return window.sessionStorage.getItem('da-portfolio-intro-seen') === 'true'; } catch { return false; }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('about');
  const [filter, setFilter] = useState('all');
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)), { rootMargin: '-35% 0px -55% 0px' });
    const revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); } }), { threshold: .12 });
    navItems.forEach(([id]) => { const section = document.getElementById(id); if (section) observer.observe(section); });
    document.querySelectorAll('.reveal-section').forEach((element) => revealObserver.observe(element));
    const onScroll = () => setShowTop(window.scrollY > 700);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { observer.disconnect(); revealObserver.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);

  useEffect(() => {
    const pointer = document.querySelector('.cursor-core'); const ring = document.querySelector('.cursor-ring');
    if (!pointer || !ring || !window.matchMedia('(pointer:fine)').matches) return undefined;
    const onMove = (event) => { pointer.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`; ring.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`; };
    const onOver = (event) => document.body.classList.toggle('cursor-hover', Boolean(event.target.closest('a, button, input, textarea')));
    window.addEventListener('pointermove', onMove); document.addEventListener('pointerover', onOver);
    return () => { window.removeEventListener('pointermove', onMove); document.removeEventListener('pointerover', onOver); };
  }, []);

  const visibleProjects = useMemo(() => projects.filter((project) => filter === 'all' || project.category === filter), [filter]);
  const navigate = (id) => { setMenuOpen(false); scrollToId(id); };

  return <div className="portfolio-shell">
    {!introComplete && <Loader onComplete={() => setIntroComplete(true)} />}
    <div className="cursor-core" aria-hidden="true" /><div className="cursor-ring" aria-hidden="true" />
    <a href="#main-content" className="skip-link">Skip to content</a>
    <header className="navbar">
      <a href="#home" className="brand" onClick={(event) => { event.preventDefault(); navigate('home'); }}>&lt;DA /&gt;</a>
      <button className="menu-toggle" aria-label="Toggle navigation menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><span /><span /><span /></button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
        {navItems.map(([id, label]) => <a key={id} className={active === id ? 'active' : ''} href={`#${id}`} onClick={(event) => { event.preventDefault(); navigate(id); }}>{label}</a>)}
      </nav>
      <p className="system-online"><i /> SYSTEM ONLINE</p>
    </header>

    <main id="main-content">
      <section id="home" className="hero-section">
        <div className="grid-backdrop" aria-hidden="true" />
        <div className="hero-copy reveal-on-load">
          <p className="terminal-label">&gt; HELLO_WORLD</p><p className="hero-overline">I'M</p>
          <h1>DOMINGO E.<br /><span>ANCOG JR.</span></h1><h2>WEB &amp; SYSTEM<br />DEVELOPER<span className="title-cursor">_</span></h2>
          <p className="hero-intro">I build modern web applications, information systems, and digital experiences focused on usability, functionality, and clean design.</p>
          <div className="button-row"><button className="button button-primary" onClick={() => navigate('projects')}>VIEW PROJECTS <span>↗</span></button><a className="button button-ghost" href={`${process.env.PUBLIC_URL}/Domingo-Ancog-CV.txt`} download>DOWNLOAD CV <span>↓</span></a></div>
          <div className="social-row" aria-label="Social links"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><span>GH</span> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><span>in</span> LinkedIn</a><a href={`mailto:${profile.email}`} aria-label="Send email"><span>@</span> Email</a></div>
        </div>
        <aside className="profile-card reveal-on-load" aria-label="Developer profile card">
          <div className="card-chrome"><span>PROFILE_ID: DA-001</span><span>NODE_02</span></div>
          <div className="portrait-frame"><img src={`${process.env.PUBLIC_URL}/Ancog.jpeg`} alt="Domingo E. Ancog Jr." width="600" height="600" /><span className="scan-line" aria-hidden="true" /><span className="corner top-left" /><span className="corner top-right" /><span className="corner bottom-left" /><span className="corner bottom-right" /></div>
          <dl className="profile-details"><div><dt>NAME</dt><dd>Domingo E. Ancog Jr.</dd></div><div><dt>ROLE</dt><dd>Web &amp; System Developer</dd></div><div><dt>LOCATION</dt><dd>Philippines</dd></div><div><dt>STATUS</dt><dd className="available"><i /> AVAILABLE</dd></div></dl><p className="mode">CURRENT_MODE <span>BUILDING_</span></p>
        </aside><p className="hero-index">SCROLL TO EXPLORE <span>↓</span></p>
      </section>

      <Section id="about" label="// ABOUT_ME" title="Built for useful, human-centered systems.">
        <div className="about-layout"><div className="about-copy reveal-section"><p>I’m an IT developer with a practical interest in building web applications and information systems that make work feel clearer. I care about the decisions behind the screen: structured data, thoughtful user flows, resilient functionality, and interfaces that are simple to use.</p><p>My work moves comfortably between frontend development, system design, UI/UX thinking, database systems, and mobile development. I enjoy turning a real process into a focused digital experience.</p><div className="interest-list">{['Web Development', 'System Development', 'UI/UX Design', 'Database Systems', 'Mobile Development'].map((item, index) => <span key={item}><b>0{index + 1}</b>{item}</span>)}</div></div><div className="info-grid reveal-section">{[['NAME', 'Domingo E. Ancog Jr.'], ['ROLE', 'Web & System Developer'], ['SPECIALIZATION', 'Web & Information Systems'], ['LOCATION', 'Philippines'], ['STATUS', 'Available for opportunities']].map(([label, value]) => <div className="info-card" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div></div>
      </Section>

      <Section id="projects" label="// SELECTED_PROJECTS" title="A selection from the build log." dark>
        <div className="project-filters" role="group" aria-label="Filter projects">{['all', 'web', 'mobile', 'systems'].map((item) => <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)} aria-pressed={filter === item}>[ {item.toUpperCase()} ]</button>)}</div><div className="project-grid">{visibleProjects.map((project) => <ProjectCard key={project.id} project={project} />)}</div>
      </Section>

      <Section id="skills" label="// TECH_STACK.exe" title="Tools selected for the job."><div className="skill-grid">{skillGroups.map((group, index) => <article className="skill-card reveal-section" key={group.title} style={{ '--card-index': index }}><div className="skill-card-top"><span>{group.title}</span><b>{group.label}</b></div><ul>{group.skills.map((skill) => <li key={skill}>{skill}<i>+</i></li>)}</ul></article>)}</div></Section>
      <Section id="experience" label="// DEVELOPMENT_LOG" title="Learning by building."><div className="timeline">{timeline.map((entry) => <article className="timeline-entry reveal-section" key={entry.year}><div className="timeline-year">{entry.year}</div><div className="timeline-content"><h3>{entry.title}</h3><ul>{entry.items.map((item) => <li key={item}>&gt; {item}</li>)}</ul></div></article>)}</div></Section>
      <Terminal />
      <Section id="contact" label="// ESTABLISH_CONNECTION" title="Let's build something great." dark><div className="contact-layout"><div className="contact-intro reveal-section"><p>Have a project, opportunity, collaboration, or idea you’d like to discuss?</p><p>Send a signal — I’m open to meaningful work and good conversations.</p><dl><div><dt>EMAIL</dt><dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd></div><div><dt>GITHUB</dt><dd><a href={profile.github} target="_blank" rel="noreferrer">github.com/your-username</a></dd></div><div><dt>LINKEDIN</dt><dd><a href={profile.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/your-profile</a></dd></div><div><dt>LOCATION</dt><dd>Philippines</dd></div></dl></div><div className="contact-panel reveal-section"><ContactForm /></div></div></Section>
    </main>
    <footer className="site-footer"><div><strong>DOMINGO E. ANCOG JR.</strong><span>WEB &amp; SYSTEM DEVELOPER</span></div><div><span>© 2026 ALL RIGHTS RESERVED</span><span>SYSTEM STATUS: <i /> ONLINE</span></div><p>/ SESSION ACTIVE</p></footer>
    <button className={showTop ? 'back-to-top visible' : 'back-to-top'} aria-label="Back to top" onClick={() => navigate('home')}>↑</button>
  </div>;
};

export default Portfolio;
