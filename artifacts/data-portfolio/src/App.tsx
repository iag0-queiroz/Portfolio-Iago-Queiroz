import { useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { FaLinkedinIn } from 'react-icons/fa6';
import { SiGithub } from 'react-icons/si';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';

const queryClient = new QueryClient();

const navItems = [
  { label: 'about', href: '#about' },
  { label: 'stack', href: '#stack' },
  { label: 'contact', href: '#contact' },
];

const technologies = ['Python', 'SQL', 'Git', 'Java', 'JavaScript', 'HTML', 'CSS'];

function PortfolioPage() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>('.reveal');

    if (!('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 },
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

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
            IQ<em>_</em>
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
        <div className="section-inner hero-grid">
          <div className="hero-content">
            <div className="eyebrow" data-testid="text-hero-eyebrow">[ 01 // DATA &amp; ROBOTICS // SÃO LUÍS ]</div>
            <h1 className="hero-title" id="hero-title" data-testid="text-hero-title">
              Iago Queiroz
            </h1>
            <p className="hero-role" data-testid="text-hero-role">
              Estudante de Ciência da Computação migrando de robótica competitiva para Engenharia de Dados.
            </p>
            <p className="hero-description" data-testid="text-hero-description">
              UFMA // São Luís, MA // background em FRC e FTC.
            </p>
            <div className="hero-actions">
              <a className="cartouche" href="#about" data-testid="link-hero-about">ver perfil&nbsp; →</a>
              <button className="cartouche secondary" type="button" onClick={handleCopyEmail} data-testid="button-copy-email">
                {emailCopied ? 'email copied' : 'copy contact'}
              </button>
            </div>
          </div>
          <aside className="portrait-panel lizard-panel" data-testid="panel-lizard">
            <div className="lizard-stage">
              <div className="lizard-label">[ ORIGINAL SPRITE // FAUNA ]</div>
              <svg
                className="lizard-illustration"
                viewBox="0 0 320 240"
                role="img"
                aria-label="Ilustração original de um lagarto em pixel art"
                shapeRendering="crispEdges"
              >
                <g className="lizard-creature">
                  <path className="lizard-tail" d="M122 130 C85 132 63 146 29 132 C59 164 96 164 137 146" />
                  <path className="lizard-body" d="M102 103 L151 83 L219 98 L236 130 L203 155 L139 151 L96 132 Z" />
                  <path className="lizard-head" d="M202 96 L250 87 L285 107 L277 134 L237 137 L218 124 Z" />
                  <path className="lizard-leg" d="M132 140 L108 170 L81 181 L91 188 L122 179 L151 151 Z" />
                  <path className="lizard-leg lizard-leg-back" d="M188 146 L181 180 L157 198 L166 204 L195 187 L210 153 Z" />
                  <path className="lizard-leg" d="M217 139 L241 163 L267 170 L263 180 L234 175 L204 150 Z" />
                  <path className="lizard-foot" d="M81 181 L65 181 L58 188 L82 188 L91 184 Z" />
                  <path className="lizard-foot" d="M157 198 L143 207 L145 214 L168 204 Z" />
                  <path className="lizard-foot" d="M263 170 L279 172 L286 179 L263 180 Z" />
                  <rect className="lizard-eye" x="257" y="101" width="9" height="9" />
                  <path className="lizard-mouth" d="M248 126 L276 126" />
                  <path className="lizard-spine" d="M137 92 L146 72 L156 88 L166 65 L177 90 L188 70 L196 96" />
                </g>
              </svg>
            </div>
            <div className="portrait-caption">[ LIZARD // ACTIVE SPRITE ]</div>
          </aside>
        </div>
      </section>

      <section className="section reveal" id="about" aria-labelledby="about-title">
        <div className="section-inner">
          <div className="section-heading">
            <div>
              <div className="section-kicker">[ 02 // ABOUT ]</div>
              <h2 className="section-title" id="about-title">Perfil direto</h2>
            </div>
          </div>
          <div className="about-grid">
            <div className="about-card" data-testid="text-about-copy">
              <p>
                Estudante de Ciência da Computação na Universidade Federal do Maranhão
                (UFMA), em São Luís, MA.
              </p>
              <p>
                Background em robótica competitiva com <strong>FRC e FTC</strong>. Atualmente,
                estou migrando para Engenharia de Dados.
              </p>
            </div>
            <aside className="about-card about-card-detail" data-testid="status-current-focus">
              <p>local</p>
              <strong>São Luís, MA</strong>
              <p>formação</p>
              <strong>UFMA // Ciência da Computação</strong>
            </aside>
          </div>
        </div>
      </section>

      <section className="section reveal" id="stack" aria-labelledby="stack-title">
        <div className="section-inner">
          <div className="section-heading">
            <div>
              <div className="section-kicker">[ 03 // STACK ]</div>
              <h2 className="section-title" id="stack-title">Tecnologias</h2>
            </div>
          </div>
          <div className="technology-card" data-testid="panel-toolchain">
            <div className="technology-list">
              {technologies.map((technology) => (
                <span className="technology-tag" key={technology} data-testid={`tag-technology-${technology.toLowerCase()}`}>
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section contact-section reveal" id="contact" aria-labelledby="contact-title">
        <div className="section-inner">
          <div className="section-heading">
            <div>
              <div className="section-kicker">[ 04 // CONTACT ]</div>
              <h2 className="section-title" id="contact-title">Fale comigo</h2>
            </div>
          </div>
          <div className="contact-layout">
            <div>
              <div className="contact-call" data-testid="text-contact-call">
                Interesse em Engenharia de Dados,
                <span> robótica ou tecnologia?</span>
              </div>
              <p className="contact-note" data-testid="text-contact-note">
                Estou aberto a conversas sobre estágio, pesquisa e projetos.
              </p>
            </div>
            <div className="contact-links">
              <a className="contact-link" href="mailto:hello@joaovictor.dev" data-testid="link-email">
                <small>email</small>
                hello@joaovictor.dev
              </a>
              <a className="contact-link" href="https://github.com/iago-queiroz" target="_blank" rel="noreferrer" data-testid="link-github">
                <span className="social-icon" aria-hidden="true"><SiGithub /></span>
                <span className="contact-link-copy">
                  <small>github // profile</small>
                  github.com/iago-queiroz
                </span>
              </a>
              <a className="contact-link" href="https://www.linkedin.com/in/iago-queiroz/" target="_blank" rel="noreferrer" data-testid="link-linkedin">
                <span className="social-icon" aria-hidden="true"><FaLinkedinIn /></span>
                <span className="contact-link-copy">
                  <small>linkedin // profile</small>
                  linkedin.com/in/iago-queiroz
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="section-inner footer" data-testid="footer-site">
        <span>IQ // São Luís, MA</span>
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