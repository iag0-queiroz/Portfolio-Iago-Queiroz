import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';

const queryClient = new QueryClient();

const navItems = [
  { label: 'about', href: '#about' },
  { label: 'stack', href: '#stack' },
  { label: 'contact', href: '#contact' },
];

const skills = [
  { name: 'Python', level: '84%', width: '84%' },
  { name: 'SQL', level: '78%', width: '78%' },
  { name: 'Data modeling', level: '66%', width: '66%' },
  { name: 'Linux / Git', level: '72%', width: '72%' },
  { name: 'Distributed systems', level: '54%', width: '54%' },
];

const tools = ['Python', 'PostgreSQL', 'Pandas', 'Docker', 'Git', 'Apache Spark', 'Arduino', 'AWS'];

function PortfolioPage() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    const email = 'hello@joaovictor.dev';
    try {
      await navigator.clipboard.writeText(email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const closeMobileNav = () => setMobileNavOpen(false);

  return (
    <main className="portfolio-root">
      <header className="site-header" data-testid="header-site">
        <div className="header-inner">
          <a className="brand" href="#top" data-testid="link-brand">
            JV<em>_</em>
          </a>
          <nav className="nav-links" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a className="nav-link" href={item.href} key={item.href} data-testid={`link-nav-${item.label}`}>
                {item.label}
              </a>
            ))}
          </nav>
          <button
            className="menu-button"
            type="button"
            aria-expanded={mobileNavOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileNavOpen((open) => !open)}
            data-testid="button-toggle-navigation"
          >
            {mobileNavOpen ? 'close' : 'menu'}
          </button>
        </div>
        {mobileNavOpen && (
          <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a className="nav-link" href={item.href} key={item.href} onClick={closeMobileNav} data-testid={`link-mobile-${item.label}`}>
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="section-inner hero-content">
          <div className="eyebrow" data-testid="text-hero-eyebrow">São Luís, MA // UFMA // CS '26</div>
          <h1 className="hero-title" id="hero-title" data-testid="text-hero-title">
            Building systems
            <span>that make sense.</span>
          </h1>
          <p className="hero-description" data-testid="text-hero-description">
            I&apos;m João Victor, a computer science student moving from competitive robotics
            into data engineering. I like the layer beneath the interface: reliable pipelines,
            clean models, and tools that stay understandable under pressure.
          </p>
          <div className="hero-actions">
            <a className="cartouche" href="#about" data-testid="link-hero-about">read the brief&nbsp; →</a>
            <button className="cartouche secondary" type="button" onClick={handleCopyEmail} data-testid="button-copy-email">
              {emailCopied ? 'email copied' : 'copy contact'}
            </button>
          </div>
        </div>
      </section>

      <section className="section" id="about" aria-labelledby="about-title">
        <div className="section-inner">
          <div className="section-heading">
            <div>
              <div className="section-kicker">01 / context</div>
              <h2 className="section-title" id="about-title">A practical point of view.</h2>
            </div>
            <div className="section-index" data-testid="text-about-index">[ 001 ]</div>
          </div>
          <div className="about-grid">
            <div className="about-copy" data-testid="text-about-copy">
              <p>
                Before I cared about orchestration, I cared about whether a robot would move
                when the match started. As a member of <strong>FRC and FTC teams</strong>,
                I learned to debug with a clock running, communicate without ceremony, and
                design for the real world instead of the happy path.
              </p>
              <p>
                At <strong>UFMA</strong>, that instinct has moved upstream. I&apos;m studying
                how raw events become useful decisions: how schemas age, how jobs fail, and
                how a small data system can be made legible to the next person who inherits it.
              </p>
              <p>
                I&apos;m early in the transition, but not vague about the direction. Build less
                noise. Keep the signal. Leave better documentation than you found.
              </p>
            </div>
            <aside className="signal-box" data-testid="status-current-focus">
              <p>current signal</p>
              <strong>Turning hardware discipline into data infrastructure.</strong>
            </aside>
          </div>
        </div>
      </section>

      <section className="section" id="stack" aria-labelledby="stack-title">
        <div className="section-inner">
          <div className="section-heading">
            <div>
              <div className="section-kicker">02 / inventory</div>
              <h2 className="section-title" id="stack-title">The working stack.</h2>
            </div>
            <div className="section-index" data-testid="text-stack-index">[ 002 ]</div>
          </div>
          <div className="inventory">
            <div className="inventory-panel" data-testid="panel-skill-status">
              <div className="panel-header">
                <span>skill_status.log</span>
                <span>updated // 2024.11</span>
              </div>
              {skills.map((skill) => (
                <div className="skill-row" key={skill.name} data-testid={`row-skill-${skill.name.toLowerCase().replaceAll(' ', '-')}`}>
                  <span className="skill-name">{skill.name}</span>
                  <div className="meter" aria-label={`${skill.name}: ${skill.level}`}>
                    <div className="meter-fill" style={{ width: skill.width }} />
                  </div>
                  <span className="skill-level">{skill.level}</span>
                </div>
              ))}
            </div>
            <div className="inventory-panel" data-testid="panel-toolchain">
              <div className="panel-header">
                <span>toolchain.txt</span>
                <span>8 loaded</span>
              </div>
              <div className="tools-list">
                {tools.map((tool) => (
                  <span className="tool-chip" key={tool} data-testid={`tag-tool-${tool.toLowerCase().replaceAll(' ', '-')}`}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section contact-section" id="contact" aria-labelledby="contact-title">
        <div className="section-inner">
          <div className="section-heading">
            <div>
              <div className="section-kicker">03 / open channel</div>
              <h2 className="section-title" id="contact-title">Let&apos;s make the data useful.</h2>
            </div>
            <div className="section-index" data-testid="text-contact-index">[ 003 ]</div>
          </div>
          <div className="contact-layout">
            <div>
              <div className="contact-call" data-testid="text-contact-call">
                Got a messy dataset,
                <span> a hard problem,</span> or a team that likes asking why?
              </div>
              <p className="contact-note" data-testid="text-contact-note">
                I&apos;m open to internships, research conversations, and projects where curiosity
                needs to become something dependable.
              </p>
            </div>
            <div className="contact-links">
              <a className="contact-link" href="mailto:hello@joaovictor.dev" data-testid="link-email">
                <small>email</small>
                hello@joaovictor.dev
              </a>
              <a className="contact-link" href="https://github.com/joaovictor-dev" target="_blank" rel="noreferrer" data-testid="link-github">
                <small>code // placeholder</small>
                github.com/joaovictor-dev
              </a>
              <a className="contact-link" href="https://www.linkedin.com/in/joaovictor-dev/" target="_blank" rel="noreferrer" data-testid="link-linkedin">
                <small>network // placeholder</small>
                linkedin.com/in/joaovictor-dev
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="section-inner footer" data-testid="footer-site">
        <span>© 2024 JV // built in São Luís</span>
        <span>status: available_</span>
      </footer>
    </main>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ErrorBoundary resetKey="/">
          <PortfolioPage />
        </ErrorBoundary>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;