'use client';

import BrowserRelease from './browser-release';

import { useEffect, useState } from 'react';

const workspace = 'https://xtremerpie-workspace.vercel.app/';

const particlePoints = Array.from({length:9},(_,row)=>Array.from({length:9},(_,col)=>({row,col})).filter(({row,col})=>Math.abs(row-col)<=1||Math.abs(row+col-8)<=1)).flat();
function ParticleMark({hero=false}:{hero?:boolean}) {
  return <span className={hero?'particle-mark particle-mark-hero':'particle-mark'} aria-hidden="true">
    {particlePoints.map(({row,col},i)=><i key={i} style={{'--r':row,'--c':col} as React.CSSProperties}/>)}
  </span>;
}

const projects = [
  { id:'01', name:'Xtreme AI Browser', type:'DESKTOP / AI / PRIVACY', desc:'A desktop browser concept bringing useful AI assistance, multi-account browsing and privacy controls into one focused experience.', mark:'XB', href:'https://github.com/Xtremerpie/xtreme-ai-browser', tags:['Electron','TypeScript','AI','Privacy'], status:'ACTIVE BUILD' },
  { id:'02', name:'ZERO OS', type:'SYSTEMS / PERFORMANCE', desc:'A from-scratch lightweight gaming OS exploration built around responsiveness, low-resource hardware and a distinct system identity.', mark:'Z', href:'https://github.com/Xtremerpie/ZERO-OS', tags:['Operating systems','C / C++','QEMU'], status:'IN DEVELOPMENT' },
  { id:'03', name:'ECHOES OF ZERO', type:'GAME / INTERACTIVE SYSTEMS', desc:'An atmospheric puzzle adventure where Echo synchronization is the central mechanic for solving environmental challenges.', mark:'E0', href:'https://github.com/Xtremerpie/ECHOES-OF-ZERO', tags:['Game design','Puzzles','Web'], status:'IN DEVELOPMENT' },
  { id:'04', name:'BuilderSpace', type:'COMMUNITY / WEB PLATFORM', desc:'A maker-focused platform for sharing projects, discovering communities and building alongside other independent creators.', mark:'B', href:'https://builder-network-rho.vercel.app/', tags:['Next.js','Supabase','Community'], status:'LIVE PREVIEW' },
  { id:'05', name:'KISAAN SHIELD', type:'AGRI-TECH / IOT', desc:'A multilingual field-monitoring project exploring accessible interfaces and sensor-based support for agricultural use.', mark:'KS', href:'https://kisaan-shield.vercel.app/', tags:['ESP32','IoT','Accessibility'], status:'LIVE PROJECT' },
  { id:'06', name:'Rafail AI', type:'DESKTOP / AI ASSISTANT', desc:'A desktop AI assistant project exploring model access, voice interaction and practical workflows.', mark:'RA', href:'https://github.com/Xtremerpie/Rafail-AI', tags:['AI','Desktop','Voice'], status:'LAB PROJECT' },
];

const games = [
  ['Tamers Frontier','Browser game','https://tamers-frontier-game.vercel.app/'],
  ['WildMoor','Survival game','https://survival-game-alpha.vercel.app/'],
  ['Hill Climb','Arcade game','https://hillclimb-rose.vercel.app/'],
  ['Turbo Drift','Racing game','https://turbodrift-gold.vercel.app/'],
];

const apps = [
  ['Daily Commander','Personal productivity','https://daily-commander.vercel.app/'],
  ['FocusHeist','Focus application','https://focusheist.netlify.app/'],
  ['ClassBoard','Study workspace','https://classboard-vert.vercel.app/'],
];

const repositories = [
  ['Rafail AI','Desktop AI assistant with model and voice support.','https://github.com/Xtremerpie/Rafail-AI'],
  ['Xyth Bot','Discord bot with moderation and AI features.','https://github.com/Xtremerpie/Xyth'],
  ['Hexorpie','Minecraft assistant and automation project.','https://github.com/Xtremerpie/Hexorpie'],
  ['XYTHERIA / ECLIPSE','3D game and interactive-world experiments.','https://github.com/Xtremerpie/ECLIPSE'],
  ['MANAPIE','Personal desktop productivity application.','https://github.com/Xtremerpie/Manapie'],
  ['AIZEL','Personal AI and voice-control exploration.','https://github.com/Xtremerpie/AIZEL'],
];

const socials = [
  ['GitHub','Code, repositories and experiments','https://github.com/Xtremerpie'],
  ['Discord','Community and conversations','https://discord.com/invite/HVkaVjC3xA'],
  ['X / Twitter','Updates and build notes','https://x.com/Xtremerpie'],
  ['Xtremerpie Labs','Developer resources','https://whop.com/xtremerpie-labs/'],
];

const stack = [
  ['01','FRONTEND','React + TypeScript + Vite','Typed, component-driven interfaces designed to stay maintainable as products grow.'],
  ['02','STYLING','Tailwind CSS','A consistent utility-first design system for responsive product interfaces.'],
  ['03','BACKEND','Python + FastAPI','A practical API foundation for application logic and AI-related services.'],
  ['04','DATA & AUTH','Supabase + PostgreSQL','Relational data, authentication and managed backend capabilities.'],
  ['05','DEPLOYMENT','Vercel / Cloudflare Pages','Frontend delivery, previews and deployment workflows.'],
];

const fields = [
  ['01','SOFTWARE & SYSTEMS','Desktop software, browsers, operating-system experiments and performance-focused builds.'],
  ['02','AI & AUTOMATION','AI assistants, model integrations, voice workflows and useful automation.'],
  ['03','GAMES & INTERACTION','Game mechanics, puzzle systems, prototypes and interactive digital worlds.'],
  ['04','WEB & COMMUNITY','Web applications, creator tools and spaces designed for collaboration.'],
];

export default function Portfolio() {
  const [light,setLight] = useState(false);
  const [menu,setMenu] = useState(false);
  const [filter,setFilter] = useState('ALL');
  const [time,setTime] = useState('--:--');
  const [progress,setProgress] = useState(0);

  useEffect(() => {
    try { setLight(localStorage.getItem('xt-theme-v2') === 'light'); } catch {}
  },[]);
  useEffect(() => {
    const update = () => setTime(new Intl.DateTimeFormat('en-IN',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'}).format(new Date()));
    update();
    const id = window.setInterval(update,30000);
    return () => window.clearInterval(id);
  },[]);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max * 100 : 0);
    };
    window.addEventListener('scroll',update,{passive:true});
    update();
    return () => window.removeEventListener('scroll',update);
  },[]);
  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]');
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if(entry.isIntersecting){entry.target.classList.add('is-visible');io.unobserve(entry.target);}
    }),{threshold:0.08});
    nodes.forEach(node => io.observe(node));
    return () => io.disconnect();
  },[filter]);
  const toggleTheme = () => setLight(value => {
    const next = !value;
    try { localStorage.setItem('xt-theme-v2',next ? 'light' : 'dark'); } catch {}
    return next;
  });
  const allCreations = [...games.map(x=>[x[0],x[1],x[2],'GAME']),...apps.map(x=>[x[0],x[1],x[2],'APP']),...repositories.map(x=>[x[0],x[1],x[2],'CODE'])];
  const visible = allCreations.filter(x=>filter==='ALL'||x[3]===filter);

  return <main className={light?'site light':'site'} id="top">
    <div className="progress-track"><span style={{width:progress+'%'}} /></div>
    <div className="grain" aria-hidden="true" />
    <div className="ambient ambient-one" aria-hidden="true" /><div className="ambient ambient-two" aria-hidden="true" />

    <header className="nav-shell">
      <a className="brand" href="#top"><span className="brand-icon"><ParticleMark/></span><span>XTREMERPIE<small>INDEPENDENT BUILDER / INDIA</small></span></a>
      <button className="mobile-menu" onClick={()=>setMenu(!menu)}>{menu?'CLOSE −':'MENU +'}</button>
      <nav className={menu?'nav-links open':'nav-links'}>
        <a href="#about" onClick={()=>setMenu(false)}>ABOUT</a><a href="#projects" onClick={()=>setMenu(false)}>PROJECTS</a><a href="#stack" onClick={()=>setMenu(false)}>STACK</a><a href="#index" onClick={()=>setMenu(false)}>INDEX</a><a href="#contact" onClick={()=>setMenu(false)}>CONTACT</a>
      </nav>
      <div className="nav-tools"><span className="clock">IST / {time}</span><button className="theme-button" onClick={toggleTheme}>{light?'☼ LIGHT':'◐ DARK'}</button></div>
    </header>

    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow"><i /> STUDENT DEVELOPER <span>/</span> INDEPENDENT BUILDER</p>
        <h1>Ideas into<br/><em>interfaces.</em><br/><span>Systems into reality.</span></h1>
        <p className="hero-description">I’m Xtremerpie. I explore the space between software engineering, AI, systems and interactive experiences — then turn what I learn into things people can use.</p>
        <div className="hero-buttons"><a className="button primary-button" href="#projects">EXPLORE MY PROJECTS <b>↗</b></a><a className="text-link" href={workspace} target="_blank" rel="noreferrer">GO TO WORKSPACE <b>↗</b></a></div>
        <div className="hero-bottomline"><span>BUILD / TEST / IMPROVE</span><span>BASED IN INDIA</span><span>SCROLL TO EXPLORE ↓</span></div>
      </div>
      <div className="hero-visual" aria-label="Abstract Xtremerpie geometric emblem">
        <div className="visual-grid" /><div className="visual-orbit orbit-a" /><div className="visual-orbit orbit-b" /><div className="visual-orbit orbit-c" />
        <div className="particle-emblem"><ParticleMark hero/></div><div className="visual-diamond d-a" /><div className="visual-diamond d-b" />
        <div className="visual-caption caption-a">XT / FORM 001</div><div className="visual-caption caption-b">ENGINEERED BY CURIOSITY</div><div className="visual-coordinate">31° N — 75° E</div>
      </div>
    </section>

    <div className="ticker"><div>BUILD WITH INTENTION <b>✳</b> THINK IN SYSTEMS <b>✳</b> SHIP THE EXPERIMENT <b>✳</b> BUILD WITH INTENTION <b>✳</b> THINK IN SYSTEMS <b>✳</b> SHIP THE EXPERIMENT <b>✳</b></div></div>

    <section className="workspace-hero" data-reveal>
      <div className="workspace-top"><span><i /> OFFICIAL APP HUB / XTREMERPIE</span><span>THE WORKSPACE — 001</span></div>
      <div className="workspace-main">
        <div className="workspace-copy"><p className="eyebrow">YOUR ENTRY POINT TO MY BUILDS</p><h2>Everything I make.<br/><em>One place to explore.</em></h2><p>Visit the Xtremerpie Workspace for applications, desktop software, project information, updates and available downloads. It’s the central hub for my creations.</p><div className="workspace-pills"><span>DESKTOP SOFTWARE</span><span>WEB APPS</span><span>PROJECT UPDATES</span><span>DOWNLOADS</span></div></div>
        <a className="workspace-cta" href={workspace} target="_blank" rel="noreferrer"><span className="cta-symbol">↗</span><b>OPEN WORKSPACE</b><small>xtremerpie-workspace.vercel.app</small></a>
      </div>
      <div className="workspace-bottom"><span>APPLICATIONS / RELEASES / PROJECTS</span><span>THE CENTRAL HUB <b>↗</b></span></div>
      <div className="workspace-orbit" aria-hidden="true" />
    </section>

    <BrowserRelease />

    <section className="section about-section" id="about">
      <div className="section-label" data-reveal><span>01 / PROFILE</span><span>THE PERSON BEHIND THE BUILDS</span></div>
      <div className="about-layout">
        <div className="about-text" data-reveal><p className="eyebrow">A LITTLE ABOUT THE BUILDER</p><h2>Curiosity is the<br/>starting <em>point.</em></h2><p className="about-lead">I’m a student developer learning by building — from desktop applications and web products to AI experiments, games and low-level systems.</p><p>I like understanding how things work beneath the surface. My process is simple: find a problem worth exploring, research the foundations, build a working version, test it and keep improving.</p><p>This site is a living index of that journey. Projects may be active, experimental or still evolving; each one represents a new problem, skill or idea explored.</p><div className="signature"><span>X.</span><div><b>XTREMERPIE</b><small>STUDENT DEVELOPER / INDEPENDENT BUILDER</small></div></div></div>
        <div className="field-stack" data-reveal>{fields.map(f=><article className="field-card" key={f[0]}><div><small>BUILD PILLAR / {f[0]}</small><i /></div><h3>{f[1]}</h3><p>{f[2]}</p></article>)}</div>
      </div>
    </section>

    <section className="section projects-section" id="projects">
      <div className="section-label" data-reveal><span>02 / SELECTED PROJECTS</span><span>THE MAIN BUILDS</span></div>
      <div className="section-heading" data-reveal><h2>Made to be<br/><em>explored.</em></h2><p>Some of the larger projects shaping my journey across software, systems, AI and interactive design.</p></div>
      <div className="project-grid">{projects.map(p=><a className="project-card" href={p.href} target="_blank" rel="noreferrer" key={p.id} data-reveal><div className="project-head"><span>{p.id} / {p.type}</span><span className="project-status">{p.status}</span></div><div className="project-monogram">{p.mark}</div><div className="project-info"><h3>{p.name}</h3><p>{p.desc}</p><div className="tag-list">{p.tags.map(t=><span key={t}>{t}</span>)}</div><div className="project-open">OPEN PROJECT <b>↗</b></div></div></a>)}</div>
      <div className="repo-footer"><span>THE OPEN NOTEBOOK / CODE, ITERATIONS & EXPERIMENTS</span><a href="https://github.com/Xtremerpie?tab=repositories" target="_blank" rel="noreferrer">BROWSE ALL GITHUB REPOSITORIES ↗</a></div>
    </section>

    <section className="section stack-section" id="stack">
      <div className="section-label" data-reveal><span>03 / TECHNOLOGY</span><span>TOOLS & ARCHITECTURE</span></div>
      <div className="section-heading" data-reveal><h2>The stack behind<br/><em>the ideas.</em></h2><p>My preferred foundation for maintainable frontend development and practical backend services.</p></div>
      <div className="stack-layout"><div className="stack-intro" data-reveal><span className="stack-glyph">⌘</span><h3>Build for clarity.<br/><em>Scale with intention.</em></h3><p>I prefer TypeScript on the frontend for stronger structure and maintainability. Python with FastAPI is my preferred direction for AI-related backend services and APIs.</p><div className="stack-note">PREFERRED ARCHITECTURE / CURRENT PORTFOLIO RUNS ON NEXT.JS + REACT + TYPESCRIPT.</div></div><div className="stack-list" data-reveal>{stack.map(s=><article className="stack-row" key={s[0]}><span>{s[0]}</span><div><small>{s[1]}</small><h3>{s[2]}</h3><p>{s[3]}</p></div><b>↗</b></article>)}</div></div>
    </section>

    <section className="section index-section" id="index">
      <div className="section-label" data-reveal><span>04 / CREATION INDEX</span><span>GAMES / APPS / REPOSITORIES</span></div>
      <div className="section-heading" data-reveal><h2>More things<br/><em>in motion.</em></h2><p>Smaller experiments, deployed applications and repository projects. Open each destination directly.</p></div>
      <div className="index-toolbar"><div className="filter-buttons">{['ALL','GAME','APP','CODE'].map(x=><button className={filter===x?'active':''} onClick={()=>setFilter(x)} key={x}>{x}</button>)}</div><span>{String(visible.length).padStart(2,'0')} PROJECTS</span></div>
      <div className="index-list">{visible.map((x,i)=><a href={x[2]} target="_blank" rel="noreferrer" className="index-row" key={x[0]}><span className="index-no">{String(i+1).padStart(2,'0')}</span><span className="index-name"><b>{x[0]}</b><small>{x[1]}</small></span><span className="index-type">{x[3]}</span><b className="index-arrow">↗</b></a>)}</div>
    </section>

    <section className="section lab-section">
      <div className="section-label" data-reveal><span>05 / THE LAB</span><span>EXPERIMENTS & OTHER DESTINATIONS</span></div>
      <div className="lab-layout"><div data-reveal><h2>Always room<br/>for the <em>next idea.</em></h2><p>Not every project fits into one category. These are additional experiments, tools and places connected to the wider Xtremerpie ecosystem.</p></div><div className="lab-links" data-reveal><a href="https://github.com/Xtremerpie/Rafail-AI" target="_blank" rel="noreferrer"><small>AI / DESKTOP</small><b>RAFAIL AI</b><span>Desktop assistant and voice-enabled AI exploration ↗</span></a><a href="https://xtremerpie-workspace.vercel.app/" target="_blank" rel="noreferrer"><small>QUICK LAUNCH / WORKFLOW</small><b>ECLIPSE CYBER</b><span>Explore the Eclipse Cyber project through the Workspace ↗</span></a><a href="https://whop.com/xtremerpie-labs/" target="_blank" rel="noreferrer"><small>RESOURCES / COMMUNITY</small><b>XTREMERPIE LABS</b><span>Developer resources and starter materials ↗</span></a><a href="https://kisaan-shield.vercel.app/" target="_blank" rel="noreferrer"><small>AGRI-TECH / IOT</small><b>KISAAN SHIELD</b><span>Open the multilingual field-monitoring project ↗</span></a></div></div>
    </section>

    <section className="contact-section" id="contact" data-reveal><p className="eyebrow">06 / FIND ME ELSEWHERE</p><h2>Follow the work.<br/><em>See what’s next.</em></h2><p>Explore the repositories, follow project updates or join the community.</p><div className="social-grid">{socials.map(s=><a href={s[2]} target="_blank" rel="noreferrer" key={s[0]}><span><b>{s[0]}</b><small>{s[1]}</small></span><i>↗</i></a>)}</div><a className="contact-workspace" href={workspace} target="_blank" rel="noreferrer">THE WORKSPACE IS THE MAIN HUB — OPEN IT HERE ↗</a></section>

    <footer className="footer"><a className="brand" href="#top"><span className="brand-icon">X<span>.</span></span><span>XTREMERPIE<small>BUILDING TECHNOLOGY. CREATING POSSIBILITIES.</small></span></a><span>© 2026 / BUILT THROUGH CURIOSITY</span><a href="#top">BACK TO TOP ↑</a></footer>
  </main>;
}
