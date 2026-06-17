"use client";
import { useState, useRef } from "react";

const SERVICES = [
  { id: 1, name: "Men's Haircut",       price: "AED 80",  duration: "45 min", svg: "haircut"   },
  { id: 2, name: "Beard Trim & Shape",  price: "AED 50",  duration: "30 min", svg: "beard"     },
  { id: 3, name: "Facial Treatment",    price: "AED 120", duration: "60 min", svg: "facial"    },
  { id: 4, name: "Hair Coloring",       price: "AED 200", duration: "90 min", svg: "color"     },
  { id: 5, name: "Hair Treatment",      price: "AED 160", duration: "75 min", svg: "treatment" },
  { id: 6, name: "Eyebrow Threading",   price: "AED 30",  duration: "20 min", svg: "threading" },
];

const STYLISTS = [
  { id: 1, name: "Ahmed K.", role: "Senior Barber",  specialty: "Fades & Beards",       exp: "8 yrs",  face: "beard"    },
  { id: 2, name: "Omar S.",  role: "Master Barber",  specialty: "Classic Cuts & Color", exp: "12 yrs", face: "mustache" },
  { id: 3, name: "Zaid M.",  role: "Barber",         specialty: "Hair Treatments",      exp: "5 yrs",  face: "clean"    },
];

const TIMES  = ["9:00 AM","9:30 AM","10:00 AM","10:30 AM","11:00 AM","11:30 AM","12:00 PM","12:30 PM","2:00 PM","2:30 PM","3:00 PM","3:30 PM","4:00 PM","4:30 PM","5:00 PM","5:30 PM"];
const DAYS   = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const DATES  = [16,17,18,19,20,21,22];
const STEPS  = ["Service","Barber","Date & Time","Details","Confirm"];

function ServiceIcon({ type, size = 44 }) {
  const g = "#C9A84C", w = "1.8";
  const s = { fill:"none", stroke:"#EDE8DF", strokeWidth:w, strokeLinecap:"round", strokeLinejoin:"round" };
  const gs = { ...s, stroke: g };
  const icons = {
    haircut: (
      <g>
        <circle cx="16" cy="16" r="5" {...gs}/>
        <circle cx="16" cy="32" r="5" {...gs}/>
        <line x1="20" y1="19" x2="38" y2="28" {...s}/>
        <line x1="20" y1="29" x2="38" y2="20" {...s}/>
        <circle cx="38" cy="24" r="2" fill={g} stroke="none"/>
      </g>
    ),
    beard: (
      <g>
        <ellipse cx="24" cy="16" rx="8" ry="7" {...s}/>
        <path d="M16 20 Q16 36 24 38 Q32 36 32 20" {...s}/>
        <path d="M20 28 Q24 31 28 28" {...gs}/>
        <circle cx="21" cy="15" r="1.2" fill="#EDE8DF" stroke="none"/>
        <circle cx="27" cy="15" r="1.2" fill="#EDE8DF" stroke="none"/>
      </g>
    ),
    facial: (
      <g>
        <circle cx="24" cy="24" r="11" {...s}/>
        <path d="M19 22 Q21 20 23 22 M25 22 Q27 20 29 22" {...gs}/>
        <path d="M20 29 Q24 32 28 29" {...s}/>
        <path d="M24 10 L24 7 M34 14 L36 12 M38 24 L41 24" stroke={g} strokeWidth="1.2" fill="none" strokeLinecap="round"/>
      </g>
    ),
    color: (
      <g>
        <path d="M28 10 L36 18 L22 34 L14 34 L14 26 Z" {...s}/>
        <path d="M28 10 L31 7 L39 15 L36 18 Z" fill={g} fillOpacity=".25" {...gs}/>
        <path d="M14 34 Q10 38 14 42 Q18 38 14 34" fill={g} stroke="none"/>
        <line x1="18" y1="29" x2="22" y2="33" {...s}/>
      </g>
    ),
    treatment: (
      <g>
        <path d="M13 30 Q13 17 24 17 Q35 17 35 30" {...s}/>
        <path d="M16 30 L16 36 Q16 40 20 40 L28 40 Q32 40 32 36 L32 30" {...s}/>
        <path d="M21 12 Q24 7 27 12 M17 14 Q20 10 23 14 M25 14 Q28 10 31 14" {...gs}/>
      </g>
    ),
    threading: (
      <g>
        <path d="M8 18 Q24 10 40 18" {...gs}/>
        <path d="M8 30 Q24 22 40 30" {...s}/>
        <circle cx="8"  cy="18" r="2.5" {...s}/>
        <circle cx="40" cy="30" r="2.5" {...s}/>
        <line x1="24" y1="14" x2="24" y2="26" strokeDasharray="2 2" {...gs} strokeWidth="1.2"/>
      </g>
    ),
  };
  return (
    <svg viewBox="0 0 48 48" width={size} height={size}>
      {icons[type] || icons.haircut}
    </svg>
  );
}

function BarberFace({ face }) {
  const skin="#D4A97A", hair="#1A1208", gold="#C9A84C";
  const facial = {
    beard:    <path d="M17 29 Q17 40 26 43 Q35 40 35 29 Q33 35 26 36 Q19 35 17 29" fill={hair}/>,
    mustache: <path d="M21 31 Q26 34 31 31 Q29 33 26 33 Q23 33 21 31" fill={hair}/>,
    clean:    null,
  };
  return (
    <svg viewBox="0 0 52 52" width="60" height="60">
      <circle cx="26" cy="26" r="26" fill="#1E1A14"/>
      <rect x="21" y="36" width="10" height="10" rx="3" fill={skin}/>
      <ellipse cx="26" cy="24" rx="10" ry="11" fill={skin}/>
      <path d="M16 22 Q16 10 26 10 Q36 10 36 22 Q34 17 30 15 Q26 13 22 15 Q18 17 16 22" fill={hair}/>
      <path d="M16 22 Q15 27 17 29 L18 22Z" fill={hair} opacity=".7"/>
      <path d="M36 22 Q37 27 35 29 L34 22Z" fill={hair} opacity=".7"/>
      <circle cx="22" cy="24" r="1.3" fill="#111"/>
      <circle cx="30" cy="24" r="1.3" fill="#111"/>
      <path d="M19 21 Q22 20 24 21 M28 21 Q30 20 33 21" stroke={hair} strokeWidth="1.1" fill="none" strokeLinecap="round"/>
      {facial[face]}
      <path d="M16 48 Q26 52 36 48 L36 52 L16 52Z" fill={gold} opacity=".9"/>
    </svg>
  );
}

function Confetti() {
  const cols = ["#C9A84C","#B8963E","#E8C97A","#F0DCA0","#EDE8DF","#3A3020"];
  return (
    <div style={{ position:"fixed",inset:0,pointerEvents:"none",zIndex:400,overflow:"hidden" }}>
      {Array.from({length:90}).map((_,i)=>{
        const sz = 5 + Math.random()*8, circle = i%3===0;
        return <div key={i} style={{
          position:"absolute", top:"-20px",
          left:`${Math.random()*100}%`,
          width:`${sz}px`, height: circle?`${sz}px`:`${sz*0.45}px`,
          background: cols[i%cols.length],
          borderRadius: circle?"50%":"2px",
          animation:`confettiFall ${2+Math.random()*2}s ease-in ${Math.random()*0.6}s forwards`,
        }}/>;
      })}
    </div>
  );
}

function FadeUp({ children, delay=0 }) {
  return <div style={{animation:`fadeUp .4s cubic-bezier(.22,.68,0,1.2) ${delay}ms both`}}>{children}</div>;
}

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,600&family=Inter:wght@300;400;500;600&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  html{scroll-behavior:smooth;}
  body{background:#0C0A06;color:#EDE8DF;font-family:'Inter',system-ui,sans-serif;-webkit-font-smoothing:antialiased;}

  @keyframes fadeUp{from{opacity:0;transform:translateY(16px);}to{opacity:1;transform:translateY(0);}}
  @keyframes pulse{0%,100%{opacity:1;}50%{opacity:.35;}}
  @keyframes auroraDrift{0%{transform:translate(0,0) scale(1);}33%{transform:translate(4%,-3%) scale(1.08);}66%{transform:translate(-3%,4%) scale(.95);}100%{transform:translate(0,0) scale(1);}}
  @keyframes auroraDrift2{0%{transform:translate(0,0);}50%{transform:translate(-4%,3%);}100%{transform:translate(0,0);}}
  @keyframes particleRise{0%{transform:translateY(0);opacity:0;}15%{opacity:.4;}85%{opacity:.4;}100%{transform:translateY(-100vh);opacity:0;}}
  @keyframes confettiFall{0%{transform:translateY(-20px) rotate(0deg);opacity:1;}100%{transform:translateY(110vh) rotate(720deg);opacity:0;}}
  @keyframes popIn{0%{transform:scale(0);opacity:0;}65%{transform:scale(1.2);}100%{transform:scale(1);opacity:1;}}

  .bg{position:fixed;inset:0;z-index:0;overflow:hidden;background:#0C0A06;}
  .blob{position:absolute;border-radius:50%;filter:blur(90px);opacity:.55;}
  .b1{width:560px;height:560px;top:-180px;left:-140px;background:radial-gradient(circle,#C9A84C22,transparent 70%);animation:auroraDrift 20s ease-in-out infinite;}
  .b2{width:480px;height:480px;bottom:-160px;right:-120px;background:radial-gradient(circle,#B8963E1A,transparent 70%);animation:auroraDrift2 24s ease-in-out infinite;}
  .b3{width:360px;height:360px;top:35%;left:50%;background:radial-gradient(circle,#C9A84C12,transparent 70%);animation:auroraDrift 28s ease-in-out infinite 3s;}
  .pt{position:absolute;width:3px;height:3px;border-radius:50%;background:#C9A84C;bottom:-8px;animation:particleRise linear infinite;}

  .page{position:relative;z-index:1;}

  .nav{display:flex;align-items:center;justify-content:space-between;padding:16px 32px;border-bottom:1px solid #2A2416;position:sticky;top:0;background:#0C0A06E8;backdrop-filter:blur(20px);z-index:200;}
  .logo-main{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:700;letter-spacing:5px;color:#FFFFFF;cursor:pointer;text-transform:uppercase;}
  .logo-main span{color:#C9A84C;}
  .logo-sub{font-size:9px;letter-spacing:4px;color:#666;text-transform:uppercase;margin-top:1px;}
  .btn-gold{background:linear-gradient(135deg,#C9A84C,#B8963E);color:#0C0A06;border:none;padding:10px 24px;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;cursor:pointer;font-family:'Inter',sans-serif;transition:all .2s;border-radius:10px;box-shadow:0 2px 12px #C9A84C35;}
  .btn-gold:hover{background:linear-gradient(135deg,#D4B870,#C9A84C);transform:translateY(-1px);box-shadow:0 5px 20px #C9A84C50;}
  .btn-gold:disabled{opacity:.3;cursor:not-allowed;transform:none;box-shadow:none;}
  .btn-ghost{background:none;color:#AAA;border:1px solid #2A2416;padding:10px 20px;font-size:10px;letter-spacing:2px;text-transform:uppercase;cursor:pointer;font-family:'Inter',sans-serif;transition:all .2s;border-radius:10px;}
  .btn-ghost:hover{border-color:#C9A84C55;color:#C9A84C;}

  .hero{padding:72px 32px 60px;border-bottom:1px solid #2A2416;display:grid;grid-template-columns:1fr auto;gap:40px;align-items:end;}
  .hero-eye{font-size:10px;letter-spacing:5px;color:#C9A84C;text-transform:uppercase;margin-bottom:16px;}
  .hero-title{font-family:'Cormorant Garamond',serif;font-size:clamp(44px,6vw,72px);font-weight:600;line-height:1.02;color:#FFFFFF;}
  .hero-title em{color:#C9A84C;font-style:italic;}
  .hero-body{margin-top:14px;font-size:13px;color:#888;line-height:1.9;font-weight:300;max-width:360px;}
  .hero-stats{display:flex;gap:40px;margin-top:36px;}
  .stat-n{font-family:'Cormorant Garamond',serif;font-size:36px;font-weight:600;color:#FFFFFF;}
  .stat-l{font-size:9px;letter-spacing:3px;color:#666;text-transform:uppercase;margin-top:3px;}
  .hero-cta{display:flex;gap:10px;margin-top:36px;}
  .badge-stars{color:#C9A84C;font-size:14px;letter-spacing:3px;}
  .badge-text{font-size:10px;color:#666;margin-top:4px;}

  .sec{padding:52px 32px;border-bottom:1px solid #2A2416;}
  .sec-eye{font-size:9px;letter-spacing:5px;color:#C9A84C;text-transform:uppercase;margin-bottom:8px;}
  .sec-title{font-family:'Cormorant Garamond',serif;font-size:clamp(22px,3vw,34px);font-weight:600;color:#FFFFFF;margin-bottom:24px;}

  .srv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;}
  .srv-card{background:#161208;border:1px solid #2A2416;border-radius:14px;padding:14px 16px;cursor:pointer;display:flex;flex-direction:row;align-items:center;gap:14px;transition:all .22s;box-shadow:0 2px 8px rgba(0,0,0,.3);}
  .srv-card:hover{transform:translateY(-2px);border-color:#C9A84C44;box-shadow:0 6px 20px rgba(201,168,76,.12);}
  .srv-card.sel{border-color:#C9A84C;box-shadow:0 0 0 2px #C9A84C33;background:#1C1608;}
  .srv-icon{width:44px;height:44px;border-radius:12px;background:#2A2416;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:background .2s;}
  .srv-card:hover .srv-icon,.srv-card.sel .srv-icon{background:#352E18;}
  .srv-info{display:flex;flex-direction:column;gap:3px;min-width:0;}
  .srv-name{font-family:'Cormorant Garamond',serif;font-size:15px;font-weight:600;color:#FFFFFF;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  .srv-meta{display:flex;gap:8px;align-items:center;}
  .srv-price{font-size:11px;font-weight:600;color:#C9A84C;}
  .srv-dur{font-size:10px;color:#666;}

  .sty-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;}
  .sty-card{background:#161208;border:1px solid #2A2416;border-radius:16px;padding:20px 14px 18px;cursor:pointer;display:flex;flex-direction:column;align-items:center;text-align:center;transition:all .22s;box-shadow:0 2px 8px rgba(0,0,0,.3);}
  .sty-card:hover{transform:translateY(-3px);border-color:#C9A84C44;box-shadow:0 8px 24px rgba(201,168,76,.1);}
  .sty-card.sel{border-color:#C9A84C;box-shadow:0 0 0 2px #C9A84C33;background:#1C1608;}
  .sty-av{width:60px;height:60px;border-radius:50%;overflow:hidden;border:2px solid #2A2416;margin-bottom:10px;transition:border-color .2s;}
  .sty-card:hover .sty-av,.sty-card.sel .sty-av{border-color:#C9A84C55;}
  .sty-name{font-family:'Cormorant Garamond',serif;font-size:15px;font-weight:600;color:#FFFFFF;}
  .sty-role{font-size:8px;letter-spacing:2px;color:#C9A84C;text-transform:uppercase;margin-top:2px;}
  .sty-spec{font-size:9px;color:#888;margin-top:4px;line-height:1.5;}
  .sty-exp{font-size:9px;color:#C9A84C88;margin-top:4px;}
  .sty-dot{display:inline-flex;align-items:center;gap:4px;margin-top:7px;font-size:9px;color:#4CAF50;letter-spacing:1px;}
  .sty-dot::before{content:'';width:5px;height:5px;border-radius:50%;background:#4CAF50;animation:pulse 2s infinite;}

  .cal-month{font-size:9px;letter-spacing:4px;color:#C9A84C;text-transform:uppercase;margin-bottom:10px;}
  .cal-days{display:flex;gap:7px;flex-wrap:wrap;margin-bottom:20px;}
  .cal-day{display:flex;flex-direction:column;align-items:center;gap:3px;padding:10px 12px;background:#161208;border:1px solid #2A2416;cursor:pointer;min-width:50px;border-radius:12px;transition:all .2s;}
  .cal-day:hover{border-color:#C9A84C44;}
  .cal-day.sel{background:linear-gradient(135deg,#C9A84C,#B8963E);border-color:#C9A84C;box-shadow:0 4px 14px #C9A84C40;}
  .cal-day.sel .cal-dn,.cal-day.sel .cal-dd{color:#0C0A06;}
  .cal-dn{font-size:9px;letter-spacing:2px;color:#666;text-transform:uppercase;}
  .cal-dd{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:600;color:#FFFFFF;}
  .times-eye{font-size:9px;letter-spacing:4px;color:#C9A84C;text-transform:uppercase;margin-bottom:10px;}
  .times-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(82px,1fr));gap:6px;}
  .t-btn{padding:9px 6px;background:#161208;border:1px solid #2A2416;color:#888;font-size:11px;cursor:pointer;text-align:center;font-family:'Inter',sans-serif;transition:all .2s;border-radius:10px;}
  .t-btn:hover{border-color:#C9A84C44;color:#FFFFFF;}
  .t-btn.sel{background:linear-gradient(135deg,#C9A84C,#B8963E);color:#0C0A06;border-color:#C9A84C;font-weight:600;box-shadow:0 3px 10px #C9A84C35;}

  .form-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
  .f-group{display:flex;flex-direction:column;gap:6px;}
  .f-group.full{grid-column:1/-1;}
  .f-label{font-size:9px;letter-spacing:3px;color:#C9A84C;text-transform:uppercase;}
  .f-input{background:#161208;border:1px solid #2A2416;color:#FFFFFF;padding:12px 14px;font-size:13px;font-family:'Inter',sans-serif;outline:none;transition:all .2s;width:100%;border-radius:12px;}
  .f-input:focus{border-color:#C9A84C55;box-shadow:0 0 0 3px #C9A84C12;}
  .f-input::placeholder{color:#444;}

  .sum-box{background:#161208;border:1px solid #2A2416;padding:24px;margin-bottom:20px;border-radius:18px;}
  .sum-preview{display:flex;gap:14px;align-items:center;padding-bottom:16px;margin-bottom:16px;border-bottom:1px solid #2A2416;}
  .sum-icon{width:52px;height:52px;background:#2A2416;border-radius:14px;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
  .sum-svc-name{font-family:'Cormorant Garamond',serif;font-size:18px;font-weight:600;color:#FFFFFF;}
  .sum-svc-meta{font-size:11px;color:#888;margin-top:2px;}
  .sum-row{display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid #0C0A06;}
  .sum-k{font-size:10px;color:#666;letter-spacing:1px;}
  .sum-v{font-size:12px;color:#FFFFFF;font-weight:500;}
  .sum-total{display:flex;justify-content:space-between;padding-top:16px;margin-top:4px;}
  .sum-tl{font-size:10px;color:#C9A84C;letter-spacing:3px;text-transform:uppercase;align-self:center;}
  .sum-tv{font-family:'Cormorant Garamond',serif;font-size:28px;font-weight:600;color:#C9A84C;}

  .step-bar{display:flex;align-items:center;margin-bottom:40px;overflow-x:auto;padding-bottom:2px;}
  .step-item{display:flex;align-items:center;gap:6px;flex-shrink:0;}
  .step-circ{width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:600;border:1.5px solid #2A2416;color:#444;background:#161208;flex-shrink:0;transition:all .3s;}
  .step-circ.active{border-color:#C9A84C;color:#C9A84C;background:#C9A84C15;}
  .step-circ.done{border-color:#C9A84C;color:#0C0A06;background:linear-gradient(135deg,#C9A84C,#B8963E);}
  .step-txt{font-size:9px;letter-spacing:2px;color:#444;text-transform:uppercase;white-space:nowrap;transition:color .3s;}
  .step-txt.active{color:#C9A84C;}
  .step-ln{flex:1;height:1px;background:#2A2416;min-width:12px;transition:background .3s;}
  .step-ln.done{background:#C9A84C44;}

  .bk-wrap{max-width:820px;margin:0 auto;padding:48px 32px;}

  .suc-wrap{text-align:center;padding:80px 32px;max-width:440px;margin:0 auto;animation:fadeUp .5s ease both;}
  .suc-icon{width:72px;height:72px;background:#C9A84C18;border:1.5px solid #C9A84C44;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 24px;font-size:30px;animation:popIn .6s cubic-bezier(.22,1.4,.36,1) both;}
  .suc-title{font-family:'Cormorant Garamond',serif;font-size:44px;font-weight:600;color:#FFFFFF;margin-bottom:12px;}
  .suc-sub{font-size:13px;color:#888;line-height:1.9;margin-bottom:24px;}
  .suc-ref{font-size:10px;color:#C9A84C;letter-spacing:4px;text-transform:uppercase;margin-bottom:28px;padding:10px 22px;border:1px solid #C9A84C33;display:inline-block;border-radius:10px;background:#161208;}

  @media(max-width:640px){
    .nav{padding:12px 18px;}
    .hero{padding:48px 18px 40px;grid-template-columns:1fr;}
    .sec{padding:40px 18px;}
    .bk-wrap{padding:32px 18px;}
    .form-grid{grid-template-columns:1fr;}
    .srv-grid{grid-template-columns:1fr;}
  }
`;

export default function App() {
  const [view, setView]   = useState("home");
  const [step, setStep]   = useState(0);
  const [sel,  setSel]    = useState({ service:null, stylist:null, day:null, time:null });
  const [form, setForm]   = useState({ name:"", phone:"", email:"", notes:"" });
  const [booked, setBooked] = useState(false);
  const topRef = useRef(null);

  const advance = (s) => setTimeout(() => { setStep(s); topRef.current?.scrollIntoView({ behavior:"smooth" }); }, 150);
  const svc = SERVICES.find(s => s.id === sel.service);
  const sty = STYLISTS.find(s => s.id === sel.stylist);

  const startBooking = (sid=null) => {
    setSel({ service:sid, stylist:null, day:null, time:null });
    setForm({ name:"", phone:"", email:"", notes:"" });
    setBooked(false);
    setStep(sid ? 1 : 0);
    setView("booking");
    window.scrollTo({ top:0, behavior:"smooth" });
  };

  const ServiceCard = ({ s, booking=false }) => (
    <div
      className={`srv-card ${sel.service===s.id?"sel":""}`}
      onClick={() => booking ? (setSel(p=>({...p,service:s.id})), advance(1)) : startBooking(s.id)}
    >
      <div className="srv-icon"><ServiceIcon type={s.svg} size={26}/></div>
      <div className="srv-info">
        <div className="srv-name">{s.name}</div>
        <div className="srv-meta">
          <span className="srv-price">{s.price}</span>
          <span className="srv-dur">· {s.duration}</span>
        </div>
      </div>
    </div>
  );

  const StyCard = ({ s, booking=false }) => (
    <div
      className={`sty-card ${sel.stylist===s.id?"sel":""}`}
      onClick={() => { if(booking){ setSel(p=>({...p,stylist:s.id})); advance(2); } }}
      style={{ cursor: booking ? "pointer" : "default" }}
    >
      <div className="sty-av"><BarberFace face={s.face}/></div>
      <div className="sty-name">{s.name}</div>
      <div className="sty-role">{s.role}</div>
      <div className="sty-spec">{s.specialty}</div>
      <div className="sty-exp">{s.exp} exp.</div>
      <div className="sty-dot">Available</div>
    </div>
  );

  return (
    <>
      <style>{css}</style>

      <div className="bg">
        <div className="blob b1"/><div className="blob b2"/><div className="blob b3"/>
        {Array.from({length:14}).map((_,i)=>(
          <div key={i} className="pt" style={{
            left:`${(i*7+5)%100}%`,
            animationDuration:`${14+(i%5)*3}s`,
            animationDelay:`${(i%7)*1.8}s`,
            opacity: 0.25+(i%3)*0.08,
          }}/>
        ))}
      </div>

      <div className="page">
        <nav className="nav">
          <div onClick={()=>{setView("home");setBooked(false);}} style={{cursor:"pointer"}}>
            <div className="logo-main">SKILLS<span>.</span></div>
            <div className="logo-sub">Barbershop · Dubai</div>
          </div>
          <button className="btn-gold" onClick={()=>startBooking()}>Book Now</button>
        </nav>

        {view==="home" && (<>
          <div className="hero">
            <div>
              <FadeUp delay={0}><div className="hero-eye">Est. 2016 · Dubai, UAE</div></FadeUp>
              <FadeUp delay={70}><h1 className="hero-title">Where <em>Craft</em><br/>Meets Care.</h1></FadeUp>
              <FadeUp delay={130}><p className="hero-body">Premium grooming for the modern gentleman. Expert barbers, 30+ services, consultation-first approach.</p></FadeUp>
              <FadeUp delay={180}>
                <div className="hero-stats">
                  <div><div className="stat-n">30+</div><div className="stat-l">Services</div></div>
                  <div><div className="stat-n">4.7★</div><div className="stat-l">Rating</div></div>
                  <div><div className="stat-n">238</div><div className="stat-l">Reviews</div></div>
                </div>
              </FadeUp>
              <FadeUp delay={230}>
                <div className="hero-cta">
                  <button className="btn-gold" onClick={()=>startBooking()}>Book Appointment</button>
                  <button className="btn-ghost" onClick={()=>document.getElementById("svc-sec")?.scrollIntoView({behavior:"smooth"})}>View Services</button>
                </div>
              </FadeUp>
            </div>
            <FadeUp delay={100}>
              <div className="hero-badge" style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:5}}>
                <div className="badge-stars">★★★★★</div>
                <div className="badge-text">4.7 · 238 Google Reviews</div>
                <div className="badge-text">6,000+ Instagram</div>
              </div>
            </FadeUp>
          </div>

          <div className="sec" id="svc-sec">
            <div className="sec-eye">What We Offer</div>
            <div className="sec-title">Our Services</div>
            <div className="srv-grid">
              {SERVICES.map((s,i)=><FadeUp key={s.id} delay={i*45}><ServiceCard s={s}/></FadeUp>)}
            </div>
          </div>

          <div className="sec">
            <div className="sec-eye">The Team</div>
            <div className="sec-title">Meet Your Barbers</div>
            <div className="sty-grid">
              {STYLISTS.map((s,i)=><FadeUp key={s.id} delay={i*70}><StyCard s={s}/></FadeUp>)}
            </div>
          </div>
        </>)}

        {view==="booking" && !booked && (
          <div className="bk-wrap" ref={topRef}>
            <div className="step-bar">
              {STEPS.map((s,i)=>(
                <div key={i} className="step-item" style={{flex:i<STEPS.length-1?1:0}}>
                  <div className={`step-circ ${i<step?"done":i===step?"active":""}`}>{i<step?"✓":i+1}</div>
                  <div className={`step-txt ${i===step?"active":""}`}>{s}</div>
                  {i<STEPS.length-1 && <div className={`step-ln ${i<step?"done":""}`}/>}
                </div>
              ))}
            </div>

            {step===0 && <FadeUp>
              <div className="sec-eye">Step 1</div>
              <div className="sec-title" style={{marginBottom:20}}>Choose Your Service</div>
              <div className="srv-grid">
                {SERVICES.map((s,i)=><FadeUp key={s.id} delay={i*40}><ServiceCard s={s} booking/></FadeUp>)}
              </div>
            </FadeUp>}

            {step===1 && <FadeUp>
              <div className="sec-eye">Step 2</div>
              <div className="sec-title" style={{marginBottom:20}}>Choose Your Barber</div>
              <div className="sty-grid">
                {STYLISTS.map((s,i)=><FadeUp key={s.id} delay={i*60}><StyCard s={s} booking/></FadeUp>)}
              </div>
            </FadeUp>}

            {step===2 && <FadeUp>
              <div className="sec-eye">Step 3</div>
              <div className="sec-title" style={{marginBottom:20}}>Pick a Date & Time</div>
              <div className="cal-month">June 2026</div>
              <div className="cal-days">
                {DAYS.map((d,i)=>(
                  <div key={i} className={`cal-day ${sel.day===i?"sel":""}`} onClick={()=>setSel(p=>({...p,day:i,time:null}))}>
                    <div className="cal-dn">{d}</div>
                    <div className="cal-dd">{DATES[i]}</div>
                  </div>
                ))}
              </div>
              {sel.day!==null && <FadeUp>
                <div className="times-eye">Available Times</div>
                <div className="times-grid">
                  {TIMES.map((t,i)=>(
                    <div key={i} className={`t-btn ${sel.time===t?"sel":""}`} onClick={()=>{setSel(p=>({...p,time:t}));advance(3);}}>{t}</div>
                  ))}
                </div>
              </FadeUp>}
            </FadeUp>}

            {step===3 && <FadeUp>
              <div className="sec-eye">Step 4</div>
              <div className="sec-title" style={{marginBottom:20}}>Your Details</div>
              <div className="form-grid">
                <div className="f-group"><label className="f-label">Full Name *</label><input className="f-input" placeholder="Your name" value={form.name} onChange={e=>setForm(p=>({...p,name:e.target.value}))}/></div>
                <div className="f-group"><label className="f-label">Phone *</label><input className="f-input" placeholder="+971 5X XXX XXXX" value={form.phone} onChange={e=>setForm(p=>({...p,phone:e.target.value}))}/></div>
                <div className="f-group full"><label className="f-label">Email (optional)</label><input className="f-input" placeholder="your@email.com" value={form.email} onChange={e=>setForm(p=>({...p,email:e.target.value}))}/></div>
                <div className="f-group full"><label className="f-label">Special Requests</label><input className="f-input" placeholder="Any notes for your barber..." value={form.notes} onChange={e=>setForm(p=>({...p,notes:e.target.value}))}/></div>
              </div>
            </FadeUp>}

            {step===4 && <FadeUp>
              <div className="sec-eye">Step 5</div>
              <div className="sec-title" style={{marginBottom:20}}>Review & Confirm</div>
              <div className="sum-box">
                <div className="sum-preview">
                  <div className="sum-icon"><ServiceIcon type={svc?.svg} size={30}/></div>
                  <div><div className="sum-svc-name">{svc?.name}</div><div className="sum-svc-meta">{svc?.duration} · {svc?.price}</div></div>
                </div>
                <div className="sum-row"><span className="sum-k">Barber</span><span className="sum-v">{sty?.name} · {sty?.role}</span></div>
                <div className="sum-row"><span className="sum-k">Date</span><span className="sum-v">{sel.day!==null?`${DAYS[sel.day]}, ${DATES[sel.day]} June 2026`:"—"}</span></div>
                <div className="sum-row"><span className="sum-k">Time</span><span className="sum-v">{sel.time}</span></div>
                <div className="sum-row"><span className="sum-k">Location</span><span className="sum-v">SKILLS Barbershop · Dubai</span></div>
                <div className="sum-row"><span className="sum-k">Client</span><span className="sum-v">{form.name}</span></div>
                <div className="sum-row"><span className="sum-k">Phone</span><span className="sum-v">{form.phone}</span></div>
                {form.notes&&<div className="sum-row"><span className="sum-k">Notes</span><span className="sum-v">{form.notes}</span></div>}
                <div className="sum-total"><span className="sum-tl">Total</span><span className="sum-tv">{svc?.price}</span></div>
              </div>
            </FadeUp>}

            <div style={{display:"flex",justifyContent:"space-between",marginTop:36}}>
              <button className="btn-ghost" onClick={()=>step>0?setStep(s=>s-1):setView("home")}>← {step>0?"Back":"Home"}</button>
              {step===3 && <button className="btn-gold" disabled={!form.name||!form.phone} onClick={()=>advance(4)}>Review →</button>}
              {step===4 && <button className="btn-gold" onClick={()=>setBooked(true)}>Confirm Booking</button>}
            </div>
          </div>
        )}

        {view==="booking" && booked && (
          <div className="suc-wrap">
            <Confetti/>
            <div className="suc-icon">✓</div>
            <h2 className="suc-title">You&apos;re Booked.</h2>
            <p className="suc-sub">Your appointment at <strong style={{color:"#EDE8DF"}}>SKILLS Barbershop</strong> is confirmed. A reminder will be sent to <strong style={{color:"#EDE8DF"}}>{form.phone}</strong>.</p>
            <div className="suc-ref">Ref · SKL-{String(Math.floor(Math.random()*9000)+1000)}</div>
            <button className="btn-gold" onClick={()=>{setView("home");setBooked(false);}}>Back to Home</button>
          </div>
        )}
      </div>
    </>
  );
}
