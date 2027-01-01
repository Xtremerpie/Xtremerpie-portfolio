'use client';

import { useEffect, useState } from 'react';

const projects = [
  { no:'01', name:'XTREME AI BROWSER', type:'DESKTOP SOFTWARE / AI', desc:'A desktop browser built around a more capable, personal browsing experience with Rafail AI.', url:'https://github.com/Xtremerpie/xtreme-ai-browser', mark:'X', tone:'gold' },
  { no:'02', name:'ZERO OS', type:'OPERATING SYSTEM', desc:'A lightweight gaming OS concept exploring performance, control and a focused desktop.', url:'https://github.com/Xtremerpie/ZERO-OS', mark:'Z', tone:'silver' },
  { no:'03', name:'ECHOES OF ZERO', type:'GAME DEVELOPMENT', desc:'An atmospheric puzzle adventure where echoes become the central mechanic.', url:'https://github.com/Xtremerpie/ECHOES-OF-ZERO', mark:'◎', tone:'red' },
  { no:'04', name:'BUILDERSPACE', type:'COMMUNITY PLATFORM', desc:'A place for independent makers to discover people, share projects and collaborate.', url:'https://builder-network-rho.vercel.app/', mark:'◇', tone:'gold' },
  { no:'05', name:'KISAAN SHIELD', type:'AGRI-TECH', desc:'A multilingual field-monitoring experience designed to make useful technology accessible.', url:'https://kisaan-shield.vercel.app/', mark:'✳', tone:'green' },
  { no:'06', name:'XTREMERPIE WORKSPACE', type:'APPS / DOWNLOADS', desc:'The central hub for applications, project information, releases and downloads.', url:'https://xtremerpie-workspace.vercel.app/', mark:'↗', tone:'blue' },
];
const creations = [
  ['TAMERS FRONTIER','Browser game','https://tamers-frontier-game.vercel.app/','GAME'],
  ['WILDMOOR','Survival game','https://survival-game-alpha.vercel.app/','GAME'],
  ['HILL CLIMB','Arcade game','https://hillclimb-rose.vercel.app/','GAME'],
  ['TURBO DRIFT','Racing game','https://turbodrift-gold.vercel.app/','GAME'],
  ['DAILY COMMANDER','Personal productivity','https://daily-commander.vercel.app/','APP'],
  ['FOCUSHEIST','Focus application','https://focusheist.netlify.app/','APP'],
  ['CLASSBOARD','Study workspace','https://classboard-vert.vercel.app/','APP'],
  ['XYTH BOT','Discord bot','https://github.com/Xtremerpie/Xyth','GITHUB'],
  ['HEXORPIE','Minecraft assistant','https://github.com/Xtremerpie/Hexorpie','GITHUB'],
  ['XYTHERIA / ECLIPSE','Game project','https://github.com/Xtremerpie/ECLIPSE','GITHUB'],
  ['MANAPIE','Desktop productivity','https://github.com/Xtremerpie/Manapie','GITHUB'],
  ['AIZEL','Personal AI project','https://github.com/Xtremerpie/AIZEL','GITHUB'],
];
const experiments = [
  ['RAFAIL AI','Desktop AI assistant and companion.','IN DEVELOPMENT','gold','https://github.com/Xtremerpie/Rafail-AI'],
  ['ECLIPSE CYBER','A quick-launch workflow for opening workspaces and tabs.','PROJECT','blue','https://xtremerpie-workspace.vercel.app/'],
  ['XTREMERPIE DEVELOPER STARTER KIT','Practical resources for developers and makers.','AVAILABLE','green','https://whop.com/xtremerpie-labs/'],
];
const socials = [['GITHUB','https://github.com/Xtremerpie'],['X / TWITTER','https://x.com/Xtremerpie'],['DISCORD','https://discord.com/invite/HVkaVjC3xA'],['WORKSPACE','https://xtremerpie-workspace.vercel.app/'],['KISAAN SHIELD','https://kisaan-shield.vercel.app/'],['WHOP / LABS','https://whop.com/xtremerpie-labs/']];

export default function Portfolio(){
 const [light,setLight]=useState(false),[menu,setMenu]=useState(false),[time,setTime]=useState(''),[progress,setProgress]=useState(0),[filter,setFilter]=useState('ALL');
 useEffect(()=>{try{setLight(localStorage.getItem('xt-theme')==='light')}catch{}},[]);
 useEffect(()=>{const tick=()=>setTime(new Intl.DateTimeFormat('en-IN',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'}).format(new Date()));tick();const id=setInterval(tick,30000);return()=>clearInterval(id)},[]);
 useEffect(()=>{const onScroll=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;setProgress(max>0?window.scrollY/max*100:0)};window.addEventListener('scroll',onScroll,{passive:true});onScroll();return()=>window.removeEventListener('scroll',onScroll)},[]);
 useEffect(()=>{const nodes=document.querySelectorAll('[data-reveal]');const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}}),{threshold:.08});nodes.forEach(n=>io.observe(n));return()=>io.disconnect()},[]);
 const toggleTheme=()=>setLight(v=>{try{localStorage.setItem('xt-theme',!v?'light':'dark')}catch{}return !v});
 const visible=creations.filter(c=>filter==='ALL'||c[3]===filter);
 return <main className={light?'site light':'site'}>
  <div className="scroll-progress"><span style={{width:progress+'%'}}/></div><div className="ambient ambient-one"/><div className="ambient ambient-two"/><div className="grain"/>
  <header className="nav"><a className="brand" href="#top"><span className="brand-symbol">X</span><span>XTREMERPIE<small>INDEPENDENT TECHNOLOGY LAB</small></span></a>
   <button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-expanded={menu}>{menu?'CLOSE':'MENU'} <span>☰</span></button>
   <nav className={menu?'nav-links open':'nav-links'}>{[['HOME','#top'],['WORK','#work'],['CREATIONS','#creations'],['ABOUT','#about'],['CONTACT','#contact']].map(([t,u])=><a key={t} href={u} onClick={()=>setMenu(false)}>{t}</a>)}</nav>
   <button className="theme" onClick={toggleTheme}><span>{light?'☀':'◐'}</span>{light?'LIGHT MODE':'DARK MODE'}</button>
  </header>
  <section className="hero wrap" id="top"><div className="hero-copy"><p className="eyebrow"><i/> INDEPENDENT TECHNOLOGY LAB <span> / INDIA / {time||'--:--'} IST</span></p>
   <h1>IDEAS INTO<br/>INTERFACES.<br/><em>THOUGHTS INTO<br/>TECHNOLOGY.</em></h1>
   <p className="hero-desc">I’m Xtremerpie — a student developer and independent builder exploring AI, software, games and tools. I like taking a concept apart, understanding it, and building something real.</p>
   <div className="hero-actions"><a className="button primary" href="#work">EXPLORE THE WORK <b>↗</b></a><a className="text-link" href="https://xtremerpie-workspace.vercel.app/" target="_blank" rel="noreferrer">OPEN MY WORKSPACE ↗</a></div>
   <div className="hero-foot"><span>DESIGN WITH INTENT</span><span>BUILD WITH CURIOSITY</span><span>SHIP, LEARN, REPEAT</span></div></div>
   <div className="hero-stage"><div className="stage-grid"/><div className="stage-ring ring-a"/><div className="stage-ring ring-b"/><div className="stage-ring ring-c"/><div className="stage-cross">+</div><div className="stage-x"><i/><b/></div><div className="stage-orb orb-a"/><div className="stage-orb orb-b"/><div className="stage-orb orb-c"/><div className="stage-caption"><b>X—001</b><span>FORM / FUNCTION / FUTURE</span></div><div className="stage-side">XTREMERPIE®</div></div>
  </section>
  <div className="ticker"><div>CREATE <b>✳</b> EXPLORE <b>✳</b> ENGINEER <b>✳</b> EXPERIMENT <b>✳</b> BUILD <b>✳</b> CREATE <b>✳</b> EXPLORE <b>✳</b> ENGINEER <b>✳</b> EXPERIMENT <b>✳</b> BUILD <b>✳</b></div></div>
  <section className="section wrap" id="work"><div className="section-head" data-reveal><div><p className="eyebrow">01 / SELECTED WORK</p><h2>Built to be<br/><em>experienced.</em></h2></div><p>Not just concepts on a screen. These are projects, systems and experiments with a direction of their own.</p></div>
   <div className="project-grid">{projects.map(p=><a className={'project-card '+p.tone} href={p.url} target="_blank" rel="noreferrer" key={p.no} data-reveal><div className="card-top"><span>PROJECT / {p.no}</span><span className="card-arrow">↗</span></div><div className="project-mark">{p.mark}</div><div className="card-info"><small>{p.type}</small><h3>{p.name}</h3><p>{p.desc}</p><span className="card-cta">DISCOVER PROJECT <b>↗</b></span></div></a>)}</div>
   <div className="work-cta"><span>MORE CODE. MORE EXPERIMENTS. MORE IDEAS.</span><a className="button outline" href="https://github.com/Xtremerpie?tab=repositories" target="_blank" rel="noreferrer">ALL GITHUB REPOSITORIES ↗</a></div>
  </section>
  <section className="workspace-banner wrap" data-reveal><div className="workspace-index">X / HUB</div><div><p className="eyebrow">THE CENTRAL ACCESS POINT</p><h2>My workspace.<br/><em>Everything in one place.</em></h2><p>Explore apps, desktop software, project information, updates and available downloads.</p></div><a className="button primary" href="https://xtremerpie-workspace.vercel.app/" target="_blank" rel="noreferrer">ENTER WORKSPACE <b>↗</b></a><div className="banner-glow"/></section>
  <section className="section wrap" id="creations"><div className="section-head" data-reveal><div><p className="eyebrow">02 / THE CREATION INDEX</p><h2>More things<br/>to <em>explore.</em></h2></div><p>Games, applications, bots and side projects from the wider Xtremerpie ecosystem. Every destination from the previous portfolio is kept here.</p></div>
   <div className="filter-bar">{['ALL','GAME','APP','GITHUB'].map(f=><button className={filter===f?'active':''} key={f} onClick={()=>setFilter(f)}>{f}</button>)}<span>{visible.length.toString().padStart(2,'0')} ENTRIES</span></div>
   <div className="creation-grid">{visible.map((c,i)=><a href={c[2]} target="_blank" rel="noreferrer" className="creation" key={c[0]} data-reveal><span className="creation-no">{String(i+1).padStart(2,'0')}</span><div><b>{c[0]}</b><small>{c[1]}</small></div><label>{c[3]}</label><i>↗</i></a>)}</div>
  </section>
  <section className="about section wrap" id="about"><div className="section-head" data-reveal><div><p className="eyebrow">03 / THE PERSON BEHIND THE BUILDS</p><h2>Curiosity first.<br/><em>Execution always.</em></h2></div><p>I’m learning, experimenting and building across different areas of technology. Each project is a chance to get better at solving real problems.</p></div>
   <div className="about-layout" data-reveal><div className="manifesto"><span className="quote-mark">“</span><h3>I don’t want to only use the future.<br/><em>I want to help build it.</em></h3><p>My interests move between AI systems, desktop applications, automation, game development and interfaces. I care about making software that feels considered, works properly and has a reason to exist.</p><a href="https://github.com/Xtremerpie" target="_blank" rel="noreferrer" className="text-link">FOLLOW THE BUILD JOURNEY ↗</a></div><div className="toolkit"><p className="eyebrow">CURRENT TOOLKIT / AREAS I EXPLORE</p>{[['01','WEB','React · Next.js · TypeScript'],['02','DESKTOP','Electron · Python · PySide6'],['03','MOBILE','Kotlin · Jetpack Compose'],['04','BACKEND + AI','Supabase · SQLite · AI APIs'],['05','CREATIVE TECH','Game systems · Automation · UX']].map(x=><div className="tool-row" key={x[0]}><span>{x[0]}</span><b>{x[1]}</b><small>{x[2]}</small></div>)}</div></div>
  </section>
  <section className="section wrap lab-section" id="labs"><div className="section-head" data-reveal><div><p className="eyebrow">04 / WORK IN PROGRESS</p><h2>The lab is<br/><em>never closed.</em></h2></div><p>Some ideas are still taking shape. This is a transparent look at experiments and ongoing work.</p></div><div className="lab-list">{experiments.map((l,i)=><a href={l[4]} target="_blank" rel="noreferrer" className="lab-row" key={l[0]} data-reveal><span className="lab-no">LAB / 0{i+1}</span><b>{l[0]}</b><span className="lab-desc">{l[1]}</span><span className={'status '+l[3]}><i/>{l[2]}</span><span className="lab-arrow">↗</span></a>)}</div></section>
  <section className="contact wrap" id="contact" data-reveal><p className="eyebrow">05 / FIND ME ELSEWHERE</p><h2>GOOD IDEAS<br/>DESERVE <em>GOOD BUILDS.</em></h2><p className="contact-copy">Explore the work, follow updates or connect through one of these platforms.</p><div className="contact-links">{socials.map(s=><a key={s[0]} href={s[1]} target="_blank" rel="noreferrer">{s[0]} <b>↗</b></a>)}</div></section>
  <footer className="footer wrap"><a className="brand" href="#top"><span className="brand-symbol">X</span><span>XTREMERPIE<small>BUILDING TECHNOLOGY. CREATING POSSIBILITIES.</small></span></a><span>© 2027 XTREMERPIE / BUILT WITH INTENT</span><a href="#top">BACK TO TOP ↑</a></footer>
 </main>
}
