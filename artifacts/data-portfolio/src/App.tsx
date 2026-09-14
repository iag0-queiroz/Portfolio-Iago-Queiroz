import { useEffect, useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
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

const panelVariants: Variants = {
  hidden: { opacity: 0, y: 34, x: -8 },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    x: 0,
    transition: { delay: index * 0.08, duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  }),
};

const reducedPanelVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.01 } },
};

function AnimatedPanel({
  children,
  className,
  index = 0,
  id,
}: {
  children: ReactNode;
  className?: string;
  index?: number;
  id?: string;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      id={id}
      className={className}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      variants={reduceMotion ? reducedPanelVariants : panelVariants}
    >
      {children}
    </motion.div>
  );
}

function PortfolioPage() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [typedLine, setTypedLine] = useState('');
  const reduceMotion = useReducedMotion();
  const terminalLine = '> SAO_LUIS_MA // UFMA // DATA_ENG';

  useEffect(() => {
    if (reduceMotion) {
      setTypedLine(terminalLine);
      return;
    }
    let cursor = 0;
    setTypedLine('');
    const timer = window.setInterval(() => {
      cursor += 1;
      setTypedLine(terminalLine.slice(0, cursor));
      if (cursor === terminalLine.length) window.clearInterval(timer);
    }, 48);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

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
          <a className="brand" href="#top" data-testid="link-brand" aria-label="Iago Queiroz home">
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
            <motion.div
              className="eyebrow"
              data-testid="text-hero-eyebrow"
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.5, delay: reduceMotion ? 0 : 0.15 }}
            >
              {typedLine}
              <span className="type-cursor" aria-hidden="true">_</span>
            </motion.div>
            <motion.h1
              className="hero-title"
              id="hero-title"
              data-testid="text-hero-title"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.65, delay: reduceMotion ? 0 : 0.5 }}
            >
              Iago <span>Queiroz</span>
            </motion.h1>
            <motion.p
              className="hero-role"
              data-testid="text-hero-role"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.55, delay: reduceMotion ? 0 : 0.7 }}
            >
              Estudante de Ciência da Computação migrando de robótica competitiva para Engenharia de Dados.
            </motion.p>
            <motion.p
              className="hero-description"
              data-testid="text-hero-description"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.5, delay: reduceMotion ? 0 : 0.82 }}
            >
              UFMA // São Luís, MA // background em FRC e FTC.
            </motion.p>
            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.5, delay: reduceMotion ? 0 : 0.95 }}
            >
              <a className="pixel-button primary" href="#about" data-testid="link-hero-about">ver perfil&nbsp; →</a>
              <button className="pixel-button secondary" type="button" onClick={handleCopyEmail} data-testid="button-copy-email">
                {emailCopied ? 'email copied' : 'copy contact'}
              </button>
            </motion.div>
          </div>
          <motion.aside
            className="portrait-panel"
            data-testid="panel-gengar"
            initial={{ opacity: 0, x: 34, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.8, delay: reduceMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="portrait-frame">
              <span className="portrait-tag">PERSONAL // SIGNAL</span>
              <img
                className="portrait-image"
                src="/assets/gengar.jpg"
                alt="Gengar plush wearing glasses in a room with illustrated artwork"
                data-testid="img-gengar"
              />
            </div>
            <div className="portrait-caption">[ REAL IMAGE // GENGAR MODE ]</div>
          </motion.aside>
        </div>
      </section>

      <section className="section" id="about" aria-labelledby="about-title">
        <div className="section-inner">
          <AnimatedPanel className="section-heading" index={0}>
            <span className="section-number">01 / 04</span>
            <div className="section-kicker">[ about // origin story ]</div>
            <h2 className="section-title" id="about-title">Perfil direto</h2>
          </AnimatedPanel>
          <div className="about-grid">
            <AnimatedPanel className="about-card" index={1} id="about-copy">
              <p>
                Estudante de Ciência da Computação na Universidade Federal do Maranhão
                (UFMA), em São Luís, MA.
              </p>
              <p>
                Background em robótica competitiva com <strong>FRC e FTC</strong>. Atualmente,
                estou migrando para Engenharia de Dados.
              </p>
            </AnimatedPanel>
            <AnimatedPanel className="about-card about-card-detail" index={2} id="about-details">
              <p>local</p>
              <strong>São Luís, MA</strong>
              <p>formação</p>
              <strong>UFMA // Ciência da Computação</strong>
            </AnimatedPanel>
          </div>
        </div>
      </section>

      <section className="section" id="stack" aria-labelledby="stack-title">
        <div className="section-inner">
          <AnimatedPanel className="section-heading" index={0}>
            <span className="section-number">02 / 04</span>
            <div className="section-kicker">[ stack // current loadout ]</div>
            <h2 className="section-title" id="stack-title">Tecnologias</h2>
          </AnimatedPanel>
          <AnimatedPanel className="technology-card" index={1} id="toolchain">
            <div className="technology-list">
              {technologies.map((technology, index) => (
                <motion.span
                  className="technology-tag"
                  key={technology}
                  data-testid={`tag-technology-${technology.toLowerCase()}`}
                  tabIndex={0}
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ delay: reduceMotion ? 0 : 0.12 + index * 0.06, duration: reduceMotion ? 0.01 : 0.35 }}
                >
                  {technology}
                </motion.span>
              ))}
            </div>
          </AnimatedPanel>
        </div>
      </section>

      <section className="section contact-section" id="contact" aria-labelledby="contact-title">
        <div className="section-inner">
          <AnimatedPanel className="section-heading" index={0}>
            <span className="section-number">03 / 04</span>
            <div className="section-kicker">[ contact // open channel ]</div>
            <h2 className="section-title" id="contact-title">Fale comigo</h2>
          </AnimatedPanel>
          <div className="contact-layout">
            <AnimatedPanel index={1}>
              <div className="contact-call" data-testid="text-contact-call">
                Interesse em Engenharia de Dados,
                <span> robótica ou tecnologia?</span>
              </div>
              <p className="contact-note" data-testid="text-contact-note">
                Estou aberto a conversas sobre estágio, pesquisa e projetos.
              </p>
            </AnimatedPanel>
            <AnimatedPanel className="contact-links" index={2}>
              <a className="contact-link" href="mailto:hello@joaovictor.dev" data-testid="link-email">
                <span className="contact-link-copy">
                  <small>email</small>
                  hello@joaovictor.dev
                </span>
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
            </AnimatedPanel>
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