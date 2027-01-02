'use client';

const downloadUrl = "https://drive.google.com/uc?export=download&id=19S7Iq8qjcLJE8X5C9G_Y3nh2JAgItX64";

export default function BrowserRelease() {
  const features = [
    ["01", "Premium browser UI", "Refined themes, animated tabs and Xtreme-branded startup motion."],
    ["02", "Smarter tab workflows", "Improved tab handling and drag-and-drop for links and supported files."],
    ["03", "Media & documents", "Integrated viewing improvements for supported video, PDF, image and document formats."],
    ["04", "Profiles & accounts", "Improved profile, Google account and multi-window workflows."],
    ["05", "Downloads & web apps", "Updated download management and website-app installation experience."],
    ["06", "Rafail AI", "AI assistance integrated into the Xtreme browsing workflow."],
  ];

  return (
    <section id="xtreme-browser-release" data-reveal style={{margin:"5rem auto",maxWidth:"1240px",padding:"0 24px"}}>
      <div style={{border:"1px solid rgba(212,175,55,.38)",borderRadius:"24px",padding:"clamp(24px,4vw,52px)",background:"radial-gradient(circle at 90% 0%,rgba(38,112,255,.16),transparent 36%),linear-gradient(135deg,#10131d,#090a0f)",boxShadow:"0 24px 80px rgba(0,0,0,.28)"}}>
        <div style={{display:"flex",justifyContent:"space-between",gap:"16px",flexWrap:"wrap",fontSize:"11px",letterSpacing:".16em",color:"#d8b85c"}}>
          <span>XTREMERPIE / PRODUCT RELEASE</span><span>WINDOWS 10 / 11 · x64</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:"24px",flexWrap:"wrap",marginTop:"28px"}}>
          <div style={{width:"76px",height:"76px",borderRadius:"22px",display:"grid",placeItems:"center",fontSize:"42px",fontWeight:900,color:"#f2c85c",background:"linear-gradient(145deg,#242a3b,#090b12)",border:"1px solid rgba(242,200,92,.45)",boxShadow:"0 0 35px rgba(48,120,255,.16)"}}>X</div>
          <div style={{flex:"1 1 360px"}}>
            <p style={{margin:0,color:"#d8b85c",fontSize:"12px",letterSpacing:".18em"}}>MAJOR PATCH UPDATE</p>
            <h2 style={{margin:"8px 0 6px",fontSize:"clamp(30px,5vw,54px)",lineHeight:1.05,color:"#f5f5f7"}}>Xtreme AI Browser <span style={{color:"#e8bd4d"}}>v0.9.0</span></h2>
            <p style={{margin:0,color:"#aeb4c2",fontSize:"16px"}}>A smarter way to explore the web — built with Rafail AI.</p>
          </div>
          <a href={downloadUrl} target="_blank" rel="noreferrer" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",padding:"15px 22px",borderRadius:"12px",background:"linear-gradient(100deg,#e8bd4d,#f3d77e)",color:"#141414",fontWeight:800,textDecoration:"none",letterSpacing:".04em"}}>DOWNLOAD FOR WINDOWS ↗</a>
        </div>
        <p style={{maxWidth:"800px",color:"#c3c8d2",lineHeight:1.8,marginTop:"28px"}}>Version 0.9.0 focuses on a more polished browsing experience, smarter tab workflows, integrated media and document viewing, profile improvements and Rafail AI. Download the Windows build and review the release notes and compatibility information before installing.</p>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:"12px",marginTop:"28px"}}>
          {features.map(([n,title,description])=>(
            <article key={n} style={{padding:"18px",borderRadius:"14px",background:"rgba(255,255,255,.035)",border:"1px solid rgba(255,255,255,.08)"}}>
              <span style={{fontSize:"11px",color:"#e5bd56",letterSpacing:".12em"}}>{n} / UPDATE</span>
              <h3 style={{margin:"10px 0 7px",fontSize:"16px",color:"#f4f4f5"}}>{title}</h3>
              <p style={{margin:0,fontSize:"13px",lineHeight:1.65,color:"#aeb4c2"}}>{description}</p>
            </article>
          ))}
        </div>
        <div style={{display:"flex",justifyContent:"space-between",gap:"12px",flexWrap:"wrap",marginTop:"24px",paddingTop:"18px",borderTop:"1px solid rgba(255,255,255,.09)",fontSize:"11px",letterSpacing:".1em",color:"#8f98a8"}}>
          <span>RELEASE DATE / 02 JAN 2027</span><span>BUILT BY XTREMERPIE · RAFAIL AI INSIDE</span>
        </div>
      </div>
    </section>
  );
}
