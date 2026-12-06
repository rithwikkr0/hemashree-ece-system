import React, { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Menu, X } from 'lucide-react';
import { caseStudies, contact, credentials, additional, type CaseStudy } from './content/portfolio';
import './portfolio.css';

const Workbench = lazy(() => import('./components/PortfolioWorkbench'));
const nav = [
  ['Projects', '#projects'], ['About', '#profile'], ['Skills', '#skills'],
  ['Credentials', '#archive'], ['Contact', '#transmission'],
];
const resume = '/assets/resume/Hemashree_BM_ECE_Resume.pdf';

function External({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={15} aria-hidden="true" /></a>;
}

function ProjectCard({ project }: { project: CaseStudy }) {
  return <article className="case-study">
    {project.image && <img className="case-image" src={project.image} loading="lazy" decoding="async"
      width={800} height={390} alt={project.alt} />}
    <div className="case-content">
      <div className="case-meta"><span>{project.domain}</span><span>{project.status}</span></div>
      <h3>{project.name}</h3>
      <p>{project.summary}</p>
      <p className="case-evidence">{project.result}</p>
      <p className="case-course"><strong>Coursework</strong> {project.course}</p>
      <ul className="tech-list" aria-label="Technologies">{project.stack.map(value => <li key={value}>{value}</li>)}</ul>
      <div className="case-links">
        <External href={project.repo}>GitHub<span className="portfolio-sr-only"> for {project.name}</span></External>
        <External href={project.evidence}>Test evidence<span className="portfolio-sr-only"> for {project.name}</span></External>
      </div>
    </div>
  </article>;
}

export default function Portfolio() {
  const [open, setOpen] = useState(false);
  const [lab, setLab] = useState(() => window.location.hash === '#signals');

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        document.getElementById('portfolio-menu-button')?.focus();
      }
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  return <div className="portfolio">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="portfolio-header">
      <div className="portfolio-wrap portfolio-header-inner">
        <a className="brand" href="#core" aria-label="Hemashree B M, home">Hemashree B M</a>
        <button type="button" className="nav-toggle" id="portfolio-menu-button" aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open} aria-controls="portfolio-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <nav id="portfolio-navigation" aria-label="Primary" className={open ? 'portfolio-nav is-open' : 'portfolio-nav'}>
          {nav.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
      </div>
    </header>
    <main id="main">
      <section id="core" className="portfolio-hero">
        <div className="portfolio-wrap hero-grid">
          <div>
            <p className="section-label">Engineering portfolio</p>
            <h1>Hemashree B M</h1>
            <p className="hero-role">ECE undergraduate · Embedded systems and robotics</p>
            <p className="hero-summary">I’m studying Electronics and Communication Engineering at Alliance University. This portfolio documents firmware, digital design and signal-analysis projects with reproducible tests and simulations.</p>
            <div className="hero-links">
              <a className="primary-action" href="#projects">Explore projects <ArrowDown size={16} aria-hidden="true" /></a>
              <a className="secondary-action" href={resume} download>Download ECE resume <Download size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <figure className="hero-evidence">
            <img src="/assets/ece/railguard-hdl.webp" width="880" height="320" fetchPriority="high"
              alt="GHDL timing trace of approach, departure, barrier and fault signals" />
            <figcaption>RailGuard-HDL · GHDL simulation waveform</figcaption>
          </figure>
        </div>
      </section>

      <section id="projects" className="portfolio-wrap portfolio-section" aria-labelledby="projects-title">
        <p className="section-label">ECE projects</p>
        <h2 id="projects-title">Featured engineering work</h2>
        <div className="case-grid">{caseStudies.slice(0, 6).map(project => <ProjectCard key={project.name} project={project} />)}</div>
        <h2 id="rf-projects" className="secondary-heading">Communications and RF</h2>
        <div className="case-grid case-grid-two">{caseStudies.slice(6).map(project => <ProjectCard key={project.name} project={project} />)}</div>
      </section>

      <section id="profile" className="portfolio-section portfolio-tint" aria-labelledby="profile-title">
        <div className="portfolio-wrap portfolio-split">
          <div>
            <p className="section-label">About</p>
            <h2 id="profile-title">Education and experience</h2>
            <p>My interests include microcontroller interfaces, fault diagnostics, robotic kinematics, digital logic and DSP. The project records distinguish host checks, firmware cross-builds and simulator results.</p>
          </div>
          <dl className="record-list">
            <div><dt>B.Tech, Electronics and Communication Engineering</dt><dd>Alliance University, Bengaluru · 2024–2028</dd></div>
            <div><dt>IoT and Robotics Intern</dt><dd>Zaalima Development Pvt. Ltd. · Remote · October 2026–present</dd></div>
          </dl>
        </div>
      </section>

      <section id="skills" className="portfolio-wrap portfolio-section" aria-labelledby="skills-title">
        <p className="section-label">Technical skills</p>
        <h2 id="skills-title">Coursework and project tools</h2>
        <dl className="skill-grid">
          <div><dt>Embedded systems</dt><dd>Embedded C/C++, Arduino Uno, ESP32, PlatformIO, ADC, GPIO and serial telemetry</dd></div>
          <div><dt>Digital logic and electronics</dt><dd>VHDL, GHDL, finite-state machines, CMOS circuits and ngspice</dd></div>
          <div><dt>DSP and communications</dt><dd>MATLAB fundamentals, GNU Octave, FIR/IIR filters, FFT, AM, ASK and BPSK</dd></div>
          <div><dt>RF and engineering analysis</dt><dd>Transmission-line fundamentals, impedance matching, Python and numerical checks</dd></div>
        </dl>
      </section>

      <section id="missions" className="portfolio-section portfolio-tint" aria-labelledby="other-title">
        <div className="portfolio-wrap">
          <p className="section-label">Other projects</p>
          <h2 id="other-title">Academic and software work</h2>
          <div className="additional-grid">{additional.map(project => <article key={project.name}>
            <h3>{project.name}</h3><p>{project.summary}</p>
            <div className="case-links">{project.links.map(link => <External key={link.href} href={link.href}>{link.label}</External>)}</div>
          </article>)}</div>
        </div>
      </section>

      <section id="lab" className="portfolio-wrap portfolio-section" aria-labelledby="lab-title">
        <p className="section-label">Interactive lab</p>
        <h2 id="lab-title">Explore the original workbench</h2>
        <p className="section-intro">The optional 3D lab and DSP controls are interactive demonstrations. The project cards link to the separate test evidence.</p>
        <button className="secondary-action" type="button" aria-expanded={lab} aria-controls="portfolio-workbench" onClick={() => setLab(!lab)}>
          {lab ? 'Close the interactive lab' : 'Open the interactive lab'}
        </button>
        <div id="portfolio-workbench" hidden={!lab} className="workbench-panel">
          {lab && <Suspense fallback={<p role="status">Loading the interactive lab…</p>}><Workbench /></Suspense>}
        </div>
      </section>

      <section id="archive" className="portfolio-section portfolio-tint" aria-labelledby="archive-title">
        <div className="portfolio-wrap portfolio-split">
          <div><p className="section-label">Credentials and events</p><h2 id="archive-title">Selected learning</h2>
            <p>DreamFlow Buildathon 2025 · Finisher, as recorded in the career master.</p>
          </div>
          <dl className="record-list">{credentials.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.issuer}</dd></div>)}</dl>
        </div>
      </section>
    </main>
    <footer id="transmission" className="portfolio-footer">
      <div className="portfolio-wrap portfolio-split">
        <div><p className="section-label">Contact</p><h2>Connect with Hemashree</h2><a href={'mailto:' + contact.email}>{contact.email}</a></div>
        <div className="footer-links">
          <a href={contact.github} target="_blank" rel="noopener noreferrer"><Github size={17} aria-hidden="true" /> GitHub</a>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={17} aria-hidden="true" /> LinkedIn</a>
          <a href={resume} download><Download size={17} aria-hidden="true" /> ECE resume</a>
        </div>
      </div>
    </footer>
  </div>;
}
