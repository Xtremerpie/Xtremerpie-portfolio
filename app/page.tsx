'use client';

import { useEffect, useState } from 'react';

const featured = [
  { n:'01', name:'Xtreme AI Browser', category:'DESKTOP / AI', year:'2027', desc:'A desktop browsing experience shaped around privacy, useful AI assistance and a calmer way to explore the web.', mark:'X', href:'https://github.com/Xtremerpie/xtreme-ai-browser', tags:['Electron','AI','Privacy'] },
  { n:'02', name:'ZERO OS', category:'SYSTEMS ENGINEERING', year:'2027', desc:'A lightweight gaming operating-system project focused on responsiveness, low-resource hardware and control.', mark:'Z', href:'https://github.com/Xtremerpie/ZERO-OS', tags:['Systems','Performance','OS'] },
  { n:'03', name:'ECHOES OF ZERO', category:'GAME DEVELOPMENT', year:'2027', desc:'An atmospheric puzzle adventure where echoes become a core mechanic for interacting with the world.', mark:'◎', href:'https://github.com/Xtremerpie/ECHOES-OF-ZERO', tags:['Game design','Puzzles','Web'] },
  { n:'04', name:'BuilderSpace', category:'COMMUNITY PLATFORM', year:'2027', desc:'A space for independent makers to discover people, share projects and build alongside one another.', mark:'◇', href:'https://builder-network-rho.vercel.app/', tags:['Community','Web app','Collaboration'] },
  { n:'05', name:'Kisaan Shield', category:'AGRI-TECH / IOT', year:'2027', desc:'A multilingual field-monitoring experience exploring accessible technology for farmers and field use.', mark:'✳', href:'https://kisaan-shield.vercel.app/', tags:['IoT','ESP32','Accessibility'] },
  { n:'06', name:'Xtremerpie Workspace', category:'PRODUCT HUB', year:'2027', desc:'A central place for applications, project information, updates and available downloads.', mark:'↗', href:'https://xtremerpie-workspace.vercel.app/', tags:['Apps','Downloads','Releases'] },
];

const creations = [
  ['Tamers Frontier','Browser game','https://tamers-frontier-game.vercel.app/','GAME'],
  ['WildMoor','Survival game','https://survival-game-alpha.vercel.app/','GAME'],
  ['Hill Climb','Arcade game','https://hillclimb-rose.vercel.app/','GAME'],
  ['Turbo Drift','Racing game','https://turbodrift-gold.vercel.app/','GAME'],
  ['Daily Commander','Personal productivity','https://daily-commander.vercel.app/','APP'],
  ['FocusHeist','Focus application','https://focusheist.netlify.app/','APP'],
  ['ClassBoard','Study workspace','https://classboard-vert.vercel.app/','APP'],
  ['Rafail AI','Desktop AI assistant','https://github.com/Xtremerpie/Rafail-AI','GITHUB'],
  ['Xyth Bot','Discord bot with moderation and AI features','https://github.com/Xtremerpie/Xyth','GITHUB'],
  ['Hexorpie','Minecraft assistant and automation','https://github.com/Xtremerpie/Hexorpie','GITHUB'],
  ['XYTHERIA / ECLIPSE','3D game project','https://github.com/Xtremerpie/ECLIPSE','GITHUB'],
  ['MANAPIE','Personal desktop productivity app','https://github.com/Xtremerpie/Manapie','GITHUB'],
  ['AIZEL','Personal AI and voice-control project','https://github.com/Xtremerpie/AIZEL','GITHUB'],
];

const socials = [
  ['GitHub','github.com/Xtremerpie','https://github.com/Xtremerpie'],
  ['Discord','Join the community','https://discord.com/invite/HVkaVjC3xA'],
  ['X / Twitter','@Xtremerpie','https://x.com/Xtremerpie'],
  ['Workspace','Apps and releases','https://xtremerpie-workspace.vercel.app/'],
  ['Kisaan Shield','Project website','https://kisaan-shield.vercel.app/'],
  ['Xtremerpie Labs','Developer resources','https://whop.com/xtremerpie-labs/'],
];

const stack = [
  { layer:'FRONTEND', title:'React + TypeScript + Vite', detail:'Typed, component-driven interfaces with a maintainable frontend foundation.' },
  { layer:'STYLING', title:'Tailwind CSS', detail:'A consistent utility-first design system for responsive product interfaces.' },
  { layer:'BACKEND', title:'Python + FastAPI', detail:'A lightweight API layer for application logic and AI-related services.' },
  { layer:'DATA + AUTH', title:'Supabase + PostgreSQL', detail:'Relational data, authentication and managed backend capabilities.' },
  { layer:'DEPLOYMENT', title:'Vercel / Cloudflare Pages', detail:'Frontend delivery, previews and deployment workflows.' },
];

const pillars = [
  ['01','SOFTWARE & SYSTEMS','Building desktop experiences, web products and lightweight systems.'],
  ['02','AI & AUTOMATION','Exploring useful AI integrations, assistants and workflows.'],
  ['03','GAMES & INTERACTION','Designing mechanics, experiments and interactive digital worlds.'],
  ['04','ENGINEERING MINDSET','Learning by testing, refining and making ideas work in practice.'],
];

export default function Portfolio() {
  const [light,setLight] = useState(false);
  const [menu,setMenu] = useState(false);
  const [filter,setFilter] = useState('ALL');
  const [time,setTime] = useState('--:--');
  const [progress,setProgress] = useState(0);

  useEffect(() => {
    try { setLight(localStorage.getItem('xt-theme') === 'light'); } catch {}
  }, []);

  useEffect(() => {
    const tick = () => setTime(new Intl.DateTimeFormat('en-IN',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'}).format(new Date()));
    tick();
    const id = window.setInterval(tick,30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max * 100 : 0);
    };
    window.addEventListener('scroll',onScroll,{passive:true});
    onScroll();
    return () => window.removeEventListener('scroll',onScroll);
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]');
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
    }),{threshold:0.08});
    nodes.forEach(node => io.observe(node));
    return () => io.disconnect();
  },[filter]);

  const toggleTheme = () => setLight(value => {
    const next = !value;
    try { localStorage.setItem('xt-theme',next ? 'light' : 'dark'); } catch {}
    return next;
  });
  const visibleCreations = creations.filter(item => filter === 'ALL' || item[3] === filter);

  return (
    <main className={light ? 'site light' : 'site'} id="top">
      <div className="scroll-progress"><span style={{width:progress+'%'}} /></div>
      <div className="grain" aria-hidden="true" />
      <div className="ambient ambient-a" aria-hidden="true" />
      <div className="ambient ambient-b" aria-hidden="true" />

      <header className="nav">
        <a className="brand" href="#top" aria-label="Xtremerpie home">
          <span className="brand-symbol">X<span>.</span></span>
          <span className="brand-word">XTREMERPIE<small>INDEPENDENT BUILDER / INDIA</small></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenu(!menu)} aria-expanded={menu}>{menu ? 'CLOSE −' : 'MENU +'}</button>
        <nav className={menu ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          <a href="#about" onClick={() => setMenu(false)}>ABOUT</a>
          <a href="#work" onClick={() => setMenu(false)}>WORK</a>
          <a href="#stack" onClick={() => setMenu(false)}>STACK</a>
          <a href="#creations" onClick={() => setMenu(false)}>INDEX</a>
          <a href="#contact" onClick={() => setMenu(false)}>CONTACT</a>
        </nav>
        <div className="nav-actions">
          <span className="local-time">IST / {time}</span>
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle colour theme"><span>{light ? '☼' : '◐'}</span>{light ? 'LIGHT' : 'DARK'}</button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-orbit orbit-one" aria-hidden="true" />
        <div className="hero-orbit orbit-two" aria-hidden="true" />
        <div className="hero-particle particle-one" aria-hidden="true" />
        <div className="hero-particle particle-two" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow"><span className="eyebrow-line" /> STUDENT DEVELOPER <span className="eyebrow-muted">/ INDEPENDENT BUILDER</span></p>
          <h1><span className="hero-name">Xtremerpie</span><span className="hero-serif">Building beyond<br/>the <em>ordinary.</em></span></h1>
          <p className="hero-intro">I build across software, AI, systems and interactive experiences — turning curiosity into projects that can be explored, tested and improved.</p>
          <div className="hero-actions">
            <a className="button button-gold" href="#work">EXPLORE SELECTED WORK <span>↗</span></a>
            <a className="quiet-link" href="https://xtremerpie-workspace.vercel.app/" target="_blank" rel="noreferrer">ENTER WORKSPACE <span>↗</span></a>
          </div>
          <div className="hero-meta"><span>BASED IN INDIA</span><span>LEARNING / BUILDING / ITERATING</span><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract geometric Xtremerpie emblem">
          <div className="art-grid" />
          <div className="art-circle circle-large" /><div className="art-circle circle-small" />
          <div className="art-diamond diamond-one" /><div className="art-diamond diamond-two" />
          <div className="art-x"><i /><b /></div>
          <div className="art-label art-label-top">STUDY / CREATE / REPEAT</div>
          <div className="art-label art-label-bottom">XT—001 / FORM STUDY</div>
          <span className="art-coordinate">31° N / 75° E</span>
        </div>
      </section>

      <div className="marquee"><div>CURIOUS BY NATURE <b>✳</b> BUILT THROUGH PRACTICE <b>✳</b> OPEN TO WHAT'S NEXT <b>✳</b> CURIOUS BY NATURE <b>✳</b> BUILT THROUGH PRACTICE <b>✳</b> OPEN TO WHAT'S NEXT <b>✳</b></div></div>

      <section className="section about-section" id="about">
        <div className="section-kicker" data-reveal><span>01 / ABOUT</span><span>THE PERSON BEHIND THE BUILDS</span></div>
        <div className="about-grid">
          <div className="about-copy" data-reveal>
            <h2>Still learning.<br/>Already <em>building.</em></h2>
            <p className="lead-copy">I’m Xtremerpie — a student developer interested in how technology works beneath the surface and how thoughtful software can make complicated things feel simple.</p>
            <p>My work moves between desktop applications, web products, AI experiments, automation, games and system-level ideas. I enjoy the full process: understanding a problem, shaping an approach, building a first version and improving it through testing.</p>
            <p>This portfolio is a living record of that process. Some projects are actively evolving; others are experiments that helped me learn a new tool or way of thinking.</p>
            <div className="signature"><span className="signature-mark">X.</span><span><b>XTREMERPIE</b><small>STUDENT DEVELOPER / INDEPENDENT BUILDER</small></span></div>
          </div>
          <div className="pillar-list" data-reveal>
            {pillars.map(item => <article className="pillar" key={item[0]}><div className="pillar-top"><span>FIELD NOTE / {item[0]}</span><i /></div><h3>{item[1]}</h3><p>{item[2]}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section work-section" id="work">
        <div className="section-kicker" data-reveal><span>02 / SELECTED WORK</span><span>PROJECTS WITH A PURPOSE</span></div>
        <div className="section-title-row" data-reveal><h2>Projects that<br/><em>keep moving.</em></h2><p>A selection of the systems, products and experiences I’m currently building and developing.</p></div>
        <div className="project-grid">
          {featured.map(project => <a className="project-card" href={project.href} target="_blank" rel="noreferrer" key={project.n} data-reveal>
            <div className="project-top"><span>{project.n} / {project.category}</span><span>{project.year} ↗</span></div>
            <div className="project-watermark">{project.mark}</div>
            <div className="project-bottom"><h3>{project.name}</h3><p>{project.desc}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><span className="project-visit">EXPLORE PROJECT <b>↗</b></span></div>
          </a>)}
        </div>
        <div className="all-work-row"><span>THE OPEN NOTEBOOK — CODE, ITERATIONS & EXPERIMENTS</span><a href="https://github.com/Xtremerpie?tab=repositories" target="_blank" rel="noreferrer">VIEW ALL REPOSITORIES ↗</a></div>
      </section>

      <section className="workspace-feature" data-reveal>
        <div className="workspace-number">X / HUB</div>
        <div className="workspace-copy"><p className="eyebrow">THE CENTRAL ACCESS POINT</p><h2>One place for<br/><em>everything I make.</em></h2><p>Visit the workspace for apps, desktop software, project information, updates and available downloads.</p><div className="workspace-tags"><span>DESKTOP APPS</span><span>WEB PROJECTS</span><span>UPDATES</span><span>DOWNLOADS</span></div></div>
        <a className="button button-gold" href="https://xtremerpie-workspace.vercel.app/" target="_blank" rel="noreferrer">OPEN WORKSPACE <span>↗</span></a>
        <div className="workspace-ring" />
      </section>

      <section className="section stack-section" id="stack">
        <div className="section-kicker" data-reveal><span>03 / TECHNOLOGY</span><span>TOOLS & ARCHITECTURE</span></div>
        <div className="section-title-row" data-reveal><h2>The stack behind<br/><em>the ideas.</em></h2><p>My preferred foundation for building maintainable interfaces and scalable application services.</p></div>
        <div className="stack-layout">
          <div className="stack-intro" data-reveal><span className="stack-symbol">⌘</span><h3>Choose the right tool.<br/><em>Understand the trade-offs.</em></h3><p>TypeScript is my preferred frontend language because it helps keep larger codebases understandable and maintainable. For AI-oriented APIs and backend services, Python with FastAPI is a practical fit.</p><p className="stack-note">CURRENT REPOSITORY NOTE: THIS PORTFOLIO RUNS ON NEXT.JS, REACT AND TYPESCRIPT.</p></div>
          <div className="stack-list" data-reveal>{stack.map((item,index)=><article className="stack-item" key={item.layer}><span className="stack-index">0{index+1}</span><div><small>{item.layer}</small><h3>{item.title}</h3><p>{item.detail}</p></div><span className="stack-arrow">↗</span></article>)}</div>
        </div>
      </section>

      <section className="section creations-section" id="creations">
        <div className="section-kicker" data-reveal><span>04 / CREATION INDEX</span><span>THE WIDER ECOSYSTEM</span></div>
        <div className="section-title-row" data-reveal><h2>More to<br/><em>discover.</em></h2><p>Smaller builds, experiments and deployed projects. Browse by category and open the original destination.</p></div>
        <div className="filter-row"><div className="filters">{['ALL','GAME','APP','GITHUB'].map(value=><button key={value} className={filter===value?'selected':''} onClick={()=>setFilter(value)}>{value}</button>)}</div><span>{String(visibleCreations.length).padStart(2,'0')} ENTRIES</span></div>
        <div className="creation-list">{visibleCreations.map((item,index)=><a className="creation-row" href={item[2]} target="_blank" rel="noreferrer" key={item[0]} data-reveal><span className="creation-index">{String(index+1).padStart(2,'0')}</span><span className="creation-name"><b>{item[0]}</b><small>{item[1]}</small></span><span className="creation-type">{item[3]}</span><span className="creation-arrow">↗</span></a>)}</div>
      </section>

      <section className="section lab-section">
        <div className="section-kicker" data-reveal><span>05 / IN THE LAB</span><span>ONGOING DIRECTIONS</span></div>
        <div className="lab-grid">
          <div data-reveal><h2>Not every idea<br/>is <em>finished.</em></h2><p>Some projects are still evolving. I keep this space open for experiments, new directions and work that is being shaped.</p></div>
          <div className="lab-notes" data-reveal>
            <a href="https://github.com/Xtremerpie/Rafail-AI" target="_blank" rel="noreferrer"><span>LAB / 01</span><div><b>RAFAIL AI</b><small>Desktop AI assistant and companion.</small></div><i>↗</i></a>
            <a href="https://xtremerpie-workspace.vercel.app/" target="_blank" rel="noreferrer"><span>LAB / 02</span><div><b>ECLIPSE CYBER</b><small>A quick-launch workflow for tabs and workspaces.</small></div><i>↗</i></a>
            <a href="https://whop.com/xtremerpie-labs/" target="_blank" rel="noreferrer"><span>LAB / 03</span><div><b>DEVELOPER STARTER KIT</b><small>Practical resources for developers and makers.</small></div><i>↗</i></a>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact" data-reveal>
        <p className="eyebrow">06 / CONTACT & ELSEWHERE</p><h2>Let's make<br/><em>something matter.</em></h2><p>Explore the work, follow the build journey or find me across these platforms.</p>
        <div className="social-grid">{socials.map(item=><a href={item[2]} target="_blank" rel="noreferrer" key={item[0]}><span><b>{item[0]}</b><small>{item[1]}</small></span><i>↗</i></a>)}</div>
      </section>

      <footer className="footer">
        <a className="brand" href="#top"><span className="brand-symbol">X<span>.</span></span><span className="brand-word">XTREMERPIE<small>BUILDING TECHNOLOGY. CREATING POSSIBILITIES.</small></span></a>
        <span>© 2027 XTREMERPIE / BUILT WITH CURIOSITY</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
