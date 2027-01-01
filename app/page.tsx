'use client';

import { useEffect, useState } from 'react';

const projects = [
  { no:'01', name:'XTREME AI BROWSER', type:'DESKTOP · AI', desc:'A Windows browser with Rafail AI built into the browsing experience.', url:'https://github.com/Xtremerpie/xtreme-ai-browser', mark:'X/', tone:'gold' },
  { no:'02', name:'ZERO OS', type:'SYSTEM CONCEPT', desc:'A quieter, lighter operating system concept built around control and focus.', url:'https://github.com/Xtremerpie/ZERO-OS', mark:'Z', tone:'light' },
  { no:'03', name:'ECHOES OF ZERO', type:'NARRATIVE GAME', desc:'A world where every action leaves a trace. An experiment in echo-driven puzzles.', url:'https://github.com/Xtremerpie/ECHOES-OF-ZERO', mark:'◎', tone:'silver' },
  { no:'04', name:'BUILDERSPACE', type:'PLATFORM', desc:'A space for makers to find each other, share work and build in public.', url:'https://builder-network-rho.vercel.app/', mark:'◇', tone:'gold' },
  { no:'05', name:'KISAAN SHIELD', type:'AGRI-TECH', desc:'Technology in service of the people who grow our food.', url:'https://kisaan-shield.vercel.app/', mark:'✳', tone:'green' },
  { no:'06', name:'ECLIPSE CYBER', type:'TOOLS · PRODUCTIVITY', desc:'A control centre for developer workflows and workspace automation.', url:'https://xtremerpie-workspace.vercel.app/', mark:'◐', tone:'red' },
];
const labs = [
  ['RAFAIL AI','A desktop companion with persistent memory.','IN DEVELOPMENT','gold','https://github.com/Xtremerpie/Rafail-AI'],
  ['NEXUS-BRAIN','An experimental intelligence project.','EXPERIMENT','red','https://github.com/Xtremerpie'],
  ['VYRXONE FORGE','A control centre for developer projects.','IN DEVELOPMENT','gold','https://github.com/Xtremerpie'],
  ['DEVELOPER STARTER KIT','A head start for other builders.','PROJECT','green','https://whop.com/xtremerpie-labs/'],
];
const moreLinks = [
  ['XYTH BOT','Discord automation','https://github.com/Xtremerpie/Xyth'],
  ['HEXORPIE','Minecraft assistant','https://github.com/Xtremerpie/Hexorpie'],
  ['XYTHERIA / ECLIPSE','Game development','https://github.com/Xtremerpie/ECLIPSE'],
  ['MANAPIE','Desktop productivity','https://github.com/Xtremerpie/Manapie'],
  ['AIZEL','Personal AI concept','https://github.com/Xtremerpie/AIZEL'],
  ['TAMERS FRONTIER','Browser game','https://tamers-frontier-game.vercel.app/'],
  ['WILDMOOR','Survival game','https://survival-game-alpha.vercel.app/'],
  ['HILL CLIMB','Arcade game','https://hillclimb-rose.vercel.app/'],
  ['TURBO DRIFT','Racing game','https://turbodrift-gold.vercel.app/'],
  ['DAILY COMMANDER','Web application','https://daily-commander.vercel.app/'],
  ['FOCUSHEIST','Focus application','https://focusheist.netlify.app/'],
  ['CLASSBOARD','Study workspace','https://classboard-vert.vercel.app/'],
];
const socials = [
  ['GITHUB','https://github.com/Xtremerpie'],['X','https://x.com/Xtremerpie'],['DISCORD','https://discord.com/invite/HVkaVjC3xA'],['WORKSPACE','https://xtremerpie-workspace.vercel.app/'],['KISAAN SHIELD','https://kisaan-shield.vercel.app/']
];

export default function Portfolio() {
  const [menu,setMenu]=useState(false);
  const [light,setLight]=useState(false);
  const [time,setTime]=useState('');
  useEffect(()=>{const update=()=>setTime(new Intl.DateTimeFormat('en-IN',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'}).format(new Date()));update();const id=setInterval(update,30000);return()=>clearInterval(id)},[]);
  useEffect(()=>{const nodes=document.querySelectorAll('[data-reveal]');const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}}),{threshold:.12});nodes.forEach(n=>io.observe(n));return()=>io.disconnect()},[]);
  return <main className={light?'site light':'site'}>
    <div className="grain" aria-hidden="true"/>
    <header className="nav">
      <a className="brand" href="#top"><span className="brand-symbol">X</span><span>XTREMERPIE<small>INDEPENDENT TECHNOLOGY LAB</small></span></a>
      <button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?'CLOSE':'MENU'} <span>☰</span></button>
      <nav className={menu?'nav-links open':'nav-links'}>{[['Home','#top'],['Work','#work'],['About','#about'],['Labs','#labs'],['Contact','#contact']].map(([t,u])=><a key={t} href={u} onClick={()=>setMenu(false)}>{t}</a>)}</nav>
      <button className="theme" onClick={()=>setLight(!light)} aria-label="Toggle colour theme"><span>{light?'☼':'◐'}</span> {light?'LIGHT':'DARK'}</button>
    </header>

    <section className="hero wrap" id="top">
      <div className="hero-copy">
        <p className="eyebrow"><i/> INDEPENDENT TECHNOLOGY LAB <span>— EST. 2023</span></p>
        <h1>NOT JUST<br/>BUILDING CODE.<br/><em>BUILDING<br/>WHAT’S NEXT.</em></h1>
        <p className="hero-desc">An independent developer exploring technology, engineering digital experiences, and turning ambitious ideas into real products.</p>
        <div className="hero-actions"><a className="button primary" href="#work">Explore my work <b>↗</b></a><a className="text-link" href="#about">Enter the laboratory <span>↓</span></a></div>
        <div className="hero-foot"><span>BASED IN INDIA</span><span>STUDENT · DEVELOPER · BUILDER</span><span>{time||'—'} IST</span></div>
      </div>
      <div className="hero-art" aria-label="Abstract Xtremerpie X emblem"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/><div className="cube cube-a"/><div className="cube cube-b"/><div className="cube cube-c"/><div className="monogram"><span className="slash slash-a"/><span className="slash slash-b"/><i/></div><div className="art-label">X—01<br/><small>IDEAS IN MOTION</small></div></div>
    </section>

    <div className="ticker"><div>DESIGN <b>✳</b> ENGINEER <b>✳</b> EXPERIMENT <b>✳</b> BUILD <b>✳</b> REPEAT <b>✳</b> DESIGN <b>✳</b> ENGINEER <b>✳</b> EXPERIMENT <b>✳</b> BUILD <b>✳</b> REPEAT <b>✳</b></div></div>

    <section className="work wrap section" id="work">
      <div className="section-head" data-reveal><div><p className="eyebrow">01 / THE ECOSYSTEM</p><h2>Six worlds.<br/>One maker.</h2></div><p>Each project keeps its own identity and shares one standard of craft. Explore the work, the experiments, and the ideas in progress.</p></div>
      <div className="project-grid">{projects.map(p=><a className={'project-card '+p.tone} href={p.url} target="_blank" rel="noreferrer" key={p.no} data-reveal><div className="card-top"><span>{p.no}</span><span>↗</span></div><div className="project-mark">{p.mark}</div><div className="card-info"><h3>{p.name}</h3><p>{p.desc}</p><small>{p.type}</small></div></a>)}</div>
      <div className="all-work"><a className="text-link" href="https://github.com/Xtremerpie?tab=repositories" target="_blank" rel="noreferrer">VIEW ALL REPOSITORIES <span>↗</span></a><a className="text-link" href="https://xtremerpie-workspace.vercel.app/" target="_blank" rel="noreferrer">APPS & DOWNLOADS <span>↗</span></a></div>
    </section>

    <section className="about wrap section" id="about">
      <div className="section-head" data-reveal><div><p className="eyebrow">02 / THE BUILDER</p><h2>One developer.<br/>The whole product.</h2></div><p>I’m an independent developer, technology enthusiast and product builder. I take ideas from the first sketch to software people can open and use.</p></div>
      <div className="about-bottom" data-reveal><div className="manifesto"><span className="quote-mark">“</span><h3>Curiosity is the starting point.<br/><em>Building is the answer.</em></h3><p>From AI systems and desktop software to games and useful tools, I like understanding how things work — then making my own version of what could exist.</p></div><div className="skills"><p className="eyebrow">SKILLS — THE TOOLKIT</p><div className="skill-grid">{[['INTERFACES','React · Next.js · TypeScript'],['DESKTOP','Electron · Python · PySide6'],['MOBILE','Kotlin · Compose'],['DATA + AI','SQLite · Supabase · AI APIs']].map(s=><div key={s[0]}><b>{s[0]}</b><span>{s[1]}</span></div>)}</div></div></div>
    </section>

    <section className="more wrap section" id="more"><div className="section-head" data-reveal><div><p className="eyebrow">02 / MORE FROM THE ARCHIVE</p><h2>Other things<br/>I’ve shipped.</h2></div><p>A few more experiments and live builds from the earlier portfolio, kept accessible rather than discarded.</p></div><div className="more-grid">{moreLinks.map((l,i)=><a href={l[2]} target="_blank" rel="noreferrer" className="more-link" key={l[0]} data-reveal><span>0{i+1}</span><b>{l[0]}</b><small>{l[1]}</small><i>↗</i></a>)}</div></section>
    <section className="labs wrap section" id="labs"><div className="section-head" data-reveal><div><p className="eyebrow">03 / LABORATORY</p><h2>Still becoming.</h2></div><p>Experiments, concepts and work in progress, shown as they are. Not every idea is finished — that’s the point.</p></div><div className="lab-list">{labs.map((l,i)=><a href={l[4]} target="_blank" rel="noreferrer" className="lab-row" key={l[0]} data-reveal><span className="lab-no">X—0{i+1}</span><b>{l[0]}</b><span className="lab-desc">{l[1]}</span><span className={'status '+l[3]}><i/>{l[2]}</span><span className="lab-arrow">↗</span></a>)}</div></section>

    <section className="contact wrap" id="contact" data-reveal><p className="eyebrow">04 / CONTACT</p><h2>LET’S BUILD SOMETHING<br/><em>IMPOSSIBLE.</em></h2><a className="button outline" href="https://github.com/Xtremerpie" target="_blank" rel="noreferrer">Start a conversation ↗</a><div className="contact-links">{socials.map(s=><a key={s[0]} href={s[1]} target="_blank" rel="noreferrer">{s[0]} ↗</a>)}</div></section>
    <footer className="footer wrap"><a className="brand" href="#top"><span className="brand-symbol">X</span><span>XTREMERPIE<small>BUILDING TECHNOLOGY. CREATING POSSIBILITIES.</small></span></a><span>© 2027 XTREMERPIE</span><a href="#top">BACK TO TOP ↑</a></footer>
  </main>;
}
