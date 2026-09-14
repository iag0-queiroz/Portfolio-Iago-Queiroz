import { useEffect, useState, type PointerEvent, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from 'framer-motion';
import { FaLinkedinIn } from 'react-icons/fa6';
import { SiGithub } from 'react-icons/si';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';

const queryClient = new QueryClient();

const navItems = [
  { label: 'about', href: '#about' },
  { label: 'projects', href: '#projects' },
  { label: 'stack', href: '#stack' },
  { label: 'contact', href: '#contact' },
];

const technologies = ['Python', 'SQL', 'Git', 'Java', 'JavaScript', 'HTML', 'CSS'];

const projects = [
  {
    number: '01',
    type: 'ORIGIN // FRC + FTC',
    title: 'Robótica competitiva',
    description: 'Experiência de campo em equipes de robótica competitiva, colaborando entre hardware, software e resolução de problemas.',
    tags: ['FRC', 'FTC', 'TEAMWORK'],
    status: 'field_notes',
  },
  {
    number: '02',
    type: 'CURRENT PATH // UFMA',
    title: 'Engenharia de Dados',
    description: 'Direção atual de estudo: transformar base em Ciência da Computação em sistemas de dados claros, úteis e confiáveis.',
    tags: ['PYTHON', 'SQL', 'DATA'],
    status: 'in_progress',
  },
  {
    number: '03',
    type: 'THIS SITE // MOTION',
    title: 'Portfólio interativo',
    description: 'Uma interface pessoal construída como uma página viva: terminal, quadrinhos, imagem real e movimento controlado.',
    tags: ['REACT', 'MOTION', '8-BIT'],
    status: 'online',
  },
];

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
  const [terminalMode, setTerminalMode] = useState(false);
  const reduceMotion = useReducedMotion();
  const terminalLine = '> SAO_LUIS_MA // UFMA // DATA_ENG';
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 160, damping: 20, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 160, damping: 20, mass: 0.5 });
  const portraitRotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
  const portraitRotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const titleX = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const titleY = useTransform(smoothY, [-0.5, 0.5], [-3, 3]);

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

  const handleHeroPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const resetHeroPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <main className={`portfolio-root${terminalMode ? ' terminal-mode' : ''}`}>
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
            className="terminal-toggle"
            type="button"
            aria-pressed={terminalMode}
            onClick={() => setTerminalMode((active) => !active)}
            data-testid="button-toggle-terminal"
          >
            <span className="terminal-toggle-light" aria-hidden="true" />
            {terminalMode ? 'visual' : 'terminal'}
          </button>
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

      <section
        className="hero"
        id="top"
        aria-labelledby="hero-title"
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={resetHeroPointer}
      >
        <div className="section-inner hero-grid">
          <motion.div className="hero-content" style={{ x: titleX, y: titleY }}>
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
            <div className="hero-status" aria-label="Current availability">
              <span className="status-dot" aria-hidden="true" />
              SIGNAL: ONLINE <span>// OPEN TO CONNECT</span>
            </div>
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
              <a className="pixel-button ghost" href="/assets/iago-queiroz-curriculo.txt" download data-testid="link-download-cv">
                baixar cv ↓
              </a>
              <button className="pixel-button secondary" type="button" onClick={handleCopyEmail} data-testid="button-copy-email">
                {emailCopied ? 'email copied' : 'copy contact'}
              </button>
            </motion.div>
          </motion.div>
          <div className="hero-visual">
            <motion.aside
              className="portrait-panel"
              data-testid="panel-gengar"
              style={{ rotateX: portraitRotateX, rotateY: portraitRotateY }}
              initial={{ opacity: 0, x: 34, rotate: 2 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.8, delay: reduceMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="portrait-frame">
                <span className="portrait-tag">PERSONAL // SIGNAL</span>
                <span className="portrait-stamp">SCENE_01</span>
                <img
                  className="portrait-image"
                  src="/assets/gengar.jpg"
                  alt="Gengar plush wearing glasses in a room with illustrated artwork"
                  data-testid="img-gengar"
                />
              </div>
              <div className="portrait-caption">[ REAL IMAGE // GENGAR MODE ]</div>
            </motion.aside>
            <span className="manga-sfx manga-sfx-top" aria-hidden="true">SCAN!</span>
            <span className="manga-sfx manga-sfx-bottom" aria-hidden="true">DATA!</span>
          </div>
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

      <section className="section projects-section" id="projects" aria-labelledby="projects-title">
        <div className="section-inner">
          <AnimatedPanel className="section-heading" index={0}>
            <span className="section-number">02 / 04</span>
            <div className="section-kicker">[ projects // signal archive ]</div>
            <h2 className="section-title" id="projects-title">Em movimento</h2>
          </AnimatedPanel>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <AnimatedPanel className="project-card" index={index + 1} key={project.number}>
                <div className="project-card-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-type">{project.type}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-card-bottom">
                  <div className="project-tags">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <span className="project-status">{project.status}</span>
                </div>
              </AnimatedPanel>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="stack" aria-labelledby="stack-title">
        <div className="section-inner">
          <AnimatedPanel className="section-heading" index={0}>
            <span className="section-number">03 / 04</span>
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
            <span className="section-number">04 / 04</span>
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
              <div className="terminal-console" aria-label="Connection status">
                <div><span>01</span> booting_contact_channel...</div>
                <div><span>02</span> location: sao_luis_ma</div>
                <div><span>03</span> status: <strong>available</strong></div>
              </div>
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
        <span>status: available_ // signal: online</span>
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