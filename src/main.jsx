import { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Activity, CalendarDays, Users, User, Receipt, Repeat, Upload,
  UserCog, Bell, Check, CheckCircle, LayoutGrid, Star,
} from 'lucide-react';
import './tokens.css';
import './app.css';
import markUrl from './assets/maidpulse-mark.svg';

/* ─── Responsive helper ──────────────────────────── */
/* Tracks a max-width media query so inline-styled components can
   collapse their grids/padding on phones. */
const useIsMobile = (bp = 768) => {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' && window.matchMedia(`(max-width:${bp}px)`).matches);
  useEffect(() => {
    const mq = window.matchMedia(`(max-width:${bp}px)`);
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [bp]);
  return isMobile;
};

/* ─── Icon ───────────────────────────────────────── */
/* Only the icons actually used on the page are imported, so Vite
   tree-shakes the rest of lucide-react out of the bundle. */
const ICONS = {
  'activity': Activity, 'calendar-days': CalendarDays, 'users': Users,
  'user': User, 'receipt': Receipt, 'repeat': Repeat, 'upload': Upload,
  'user-cog': UserCog, 'bell': Bell, 'check': Check,
  'check-circle': CheckCircle, 'layout-grid': LayoutGrid, 'star': Star,
};
const Icon = ({ name, size = 18, color = 'currentColor' }) => {
  const Cmp = ICONS[name];
  return Cmp ? <Cmp size={size} color={color} style={{ flexShrink:0 }} /> : null;
};

/* ─── Logo ───────────────────────────────────────── */
const Logo = ({ dark }) => (
  <div style={{ display:'flex', alignItems:'center', gap:9 }}>
    <img src={markUrl} width={32} height={32} alt="MaidPulse mark" />
    <span style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:21, letterSpacing:'-.02em',
      color: dark ? '#fff' : 'var(--fg-1)' }}>
      Maid<span style={{ color: dark ? 'var(--pulse-300)' : 'var(--pulse-600)' }}>Pulse</span>
    </span>
  </div>
);

/* ─── Email signup form ──────────────────────────── */
const EmailForm = ({ style: sx, label = 'Notify me at launch' }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(false);
  const isMobile = useIsMobile();

  if (submitted) return (
    <div style={{ display:'flex', alignItems:'center', gap:14, padding:'15px 22px', borderRadius:12,
      background:'var(--bg-tint)', border:'1px solid var(--pulse-300)',
      animation:'fadeslide .3s ease', ...sx }}>
      <Icon name="check-circle" size={22} color="var(--pulse-500)" />
      <div>
        <div style={{ fontFamily:'var(--font-sans)', fontWeight:700, fontSize:15, color:'var(--pulse-800)' }}>You're on the list!</div>
        <div style={{ fontFamily:'var(--font-sans)', fontSize:13, color:'var(--pulse-700)', marginTop:3 }}>
          We'll reach out as soon as early access opens.
        </div>
      </div>
    </div>
  );

  return (
    <form action="https://submit-form.com/6shW3b8v7" method="POST"
      onSubmit={e => {
        e.preventDefault();
        if (!email.includes('@')) return;
        fetch('https://submit-form.com/6shW3b8v7', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ email }),
        });
        setSubmitted(true);
      }}
      style={{ display:'flex', flexDirection: isMobile ? 'column' : 'row', gap:10, ...sx }}>
      <input
        type="email" name="email" value={email} onChange={e => setEmail(e.target.value)}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        placeholder="you@cleaningco.com" required
        style={{ flex:1, minWidth:0, padding:'13px 17px', borderRadius:10,
          border:`1.5px solid ${focused ? 'var(--pulse-500)' : 'var(--border-1)'}`,
          background:'#fff', color:'var(--fg-1)', fontFamily:'var(--font-sans)', fontSize:15,
          outline:'none', boxShadow: focused ? '0 0 0 3px var(--ring)' : 'var(--shadow-xs)',
          transition:'border-color .15s, box-shadow .15s' }} />
      <button type="submit"
        style={{ padding:'13px 24px', borderRadius:10, border:'none',
          background:'var(--pulse-500)', color:'#fff', fontFamily:'var(--font-sans)',
          fontWeight:700, fontSize:15, cursor:'pointer', whiteSpace:'nowrap',
          boxShadow:'var(--shadow-pulse)', transition:'background .15s, transform .1s' }}
        onMouseEnter={e => e.currentTarget.style.background = 'var(--pulse-600)'}
        onMouseLeave={e => e.currentTarget.style.background = 'var(--pulse-500)'}
        onMouseDown={e => e.currentTarget.style.transform = 'scale(.97)'}
        onMouseUp={e => e.currentTarget.style.transform = ''}>
        {label}
      </button>
    </form>
  );
};

/* ─── Product preview mockup ─────────────────────── */
/* The mockup is built at a fixed design width and uniformly scaled to
   fit whatever space the hero column gives it, so its internals shrink
   proportionally instead of cramming when the column gets narrow. */
const DESIGN_W = 560;
const ProductPreview = () => {
  const wrapRef = useRef(null);
  const innerRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const measure = () => {
      const w = wrapRef.current ? wrapRef.current.clientWidth : DESIGN_W;
      const s = Math.min(1, w / DESIGN_W);
      setScale(s);
      if (innerRef.current) setHeight(innerRef.current.offsetHeight * s);
    };
    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (ro && wrapRef.current) ro.observe(wrapRef.current);
    window.addEventListener('resize', measure);
    return () => { if (ro) ro.disconnect(); window.removeEventListener('resize', measure); };
  }, []);

  return (
  <div ref={wrapRef} style={{ width:'100%', height: height || undefined, overflow:'hidden',
    display:'flex', justifyContent:'center', alignItems:'flex-start' }}>
  <div ref={innerRef} style={{ width:DESIGN_W, flexShrink:0,
    transformOrigin:'top center', transform:`scale(${scale})` }}>
  <div style={{ background:'#fff', borderRadius:16, border:'1px solid var(--border-1)',
    boxShadow:'var(--shadow-lg)', overflow:'hidden' }}>
    {/* Browser chrome */}
    <div style={{ padding:'10px 16px', borderBottom:'1px solid var(--border-2)',
      background:'var(--bg-subtle)', display:'flex', alignItems:'center', gap:7 }}>
      {['#ff5f57','#febc2e','#28c840'].map(c => (
        <span key={c} style={{ width:10, height:10, borderRadius:'50%', background:c, display:'inline-block' }} />
      ))}
      <span style={{ marginLeft:10, fontFamily:'var(--font-mono)', fontSize:11, color:'var(--fg-3)' }}>
        app.maidpulse.com/calendar
      </span>
    </div>

    <div style={{ display:'flex', minHeight:300 }}>
      {/* Sidebar */}
      <div style={{ width:162, background:'var(--bg-ink)', padding:'14px 10px', flexShrink:0 }}>
        <div style={{ display:'flex', alignItems:'center', gap:7, padding:'2px 8px 14px' }}>
          <img src={markUrl} width={20} alt="" />
          <span style={{ fontFamily:'var(--font-display)', fontWeight:700, color:'#fff', fontSize:13 }}>
            Maid<span style={{ color:'var(--pulse-300)' }}>Pulse</span>
          </span>
        </div>
        {[['activity','Dashboard'],['calendar-days','Calendar',true],['users','Clients'],['user','Crew'],['receipt','Payroll']].map(([ic,lb,active]) => (
          <div key={lb} style={{ display:'flex', alignItems:'center', gap:8, padding:'7px 9px',
            borderRadius:8, marginBottom:2,
            background: active ? 'var(--pulse-500)' : 'transparent',
            color: active ? '#fff' : 'var(--fg-on-dark-2)',
            fontSize:12.5, fontWeight: active ? 600 : 500, fontFamily:'var(--font-sans)' }}>
            <Icon name={ic} size={14} />{lb}
          </div>
        ))}
      </div>

      {/* Main content */}
      <div style={{ flex:1, minWidth:0, padding:14, background:'var(--bg-app)' }}>
        {/* Stats row */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10, marginBottom:12 }}>
          {[['Jobs today','12','var(--fg-1)'],['Billed / week','$8,940','var(--fg-1)'],['Need confirm','4','var(--warning)']].map(([l,v,c]) => (
            <div key={l} style={{ background:'#fff', border:'1px solid var(--border-1)', borderRadius:10,
              padding:'10px 11px', boxShadow:'var(--shadow-xs)', minWidth:0, overflow:'hidden' }}>
              <div style={{ fontFamily:'var(--font-sans)', fontSize:9.5, textTransform:'uppercase',
                letterSpacing:'.06em', color:'var(--fg-3)', fontWeight:600 }}>{l}</div>
              <div style={{ fontFamily:'var(--font-mono)', fontWeight:700, fontSize:20, color:c, marginTop:3,
                fontVariantNumeric:'tabular-nums' }}>{v}</div>
            </div>
          ))}
        </div>

        {/* Calendar strip */}
        <div style={{ background:'#fff', border:'1px solid var(--border-1)', borderRadius:10,
          padding:12, boxShadow:'var(--shadow-xs)' }}>
          <div style={{ display:'flex', gap:8, marginBottom:8 }}>
            {['Mon','Tue','Wed','Thu','Fri'].map(d => (
              <div key={d} style={{ flex:1, textAlign:'center', fontFamily:'var(--font-sans)',
                fontSize:9, textTransform:'uppercase', letterSpacing:'.05em',
                color:'var(--fg-3)', fontWeight:600 }}>{d}</div>
            ))}
          </div>
          <div style={{ display:'flex', gap:8 }}>
            {[
              ['9:00a','129 Lincoln Pk','var(--pulse-50)','var(--pulse-800)','var(--pulse-500)'],
              ['8:30a','10 Wicker Pk','var(--success-bg)','#0a5c3c','var(--success)'],
              ['10:00a','1050 River N.','var(--warning-bg)','#7a5406','var(--warning)'],
              ['9:00a','2 Bucktown','var(--pulse-50)','var(--pulse-800)','var(--pulse-500)'],
              ['8:00a','20 Gold Cst','var(--success-bg)','#0a5c3c','var(--success)'],
            ].map(([t,loc,bg,tc,bc], i) => (
              <div key={i} style={{ flex:1, background:bg, color:tc,
                borderLeft:`3px solid ${bc}`, borderRadius:6, padding:'5px 6px',
                fontSize:9.5, fontFamily:'var(--font-sans)', fontWeight:700 }}>
                <div style={{ fontFamily:'var(--font-mono)', fontSize:8.5, opacity:.8, fontWeight:600, marginBottom:1 }}>{t}</div>
                {loc}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
  </div>
  </div>
  );
};

/* ─── Feature grid ───────────────────────────────── */
const features = [
  ['calendar-days','Smart scheduling','Drag jobs onto a week view, assign crews, and catch conflicts before they happen.'],
  ['repeat','Recurring jobs','Set weekly, bi-weekly, or monthly — MaidPulse generates these automatically.'],
  ['users','Client management','Store every client\'s address, contact info, and job history in one place. Search by name, address, or phone in seconds.'],
  ['upload','Easy contact import','Bring your existing client list in with a simple CSV import — and if you\'d rather not do it yourself, we\'ll help you get it uploaded. No manual re-entry, no data lost in the move.'],
  ['user-cog','Crew & availability','Group cleaners into crews, set weekly availability, and track all time off in one place.'],
  ['receipt','Payroll in a click','Pay hourly or by revenue share. MaidPulse builds per-cleaner line items from completed jobs.'],
  ['bell','Nightly schedules','Every crew gets tomorrow\'s stops, times, and addresses by email — the night before, automatically.'],
];

/* ─── Page ───────────────────────────────────────── */
const Page = () => {
  const isMobile = useIsMobile();
  const px = isMobile ? 20 : 48;
  return (
  <div style={{ fontFamily:'var(--font-sans)', color:'var(--fg-1)' }}>

    {/* ── Nav ── */}
    <nav style={{ position:'sticky', top:0, zIndex:100,
      background:'rgba(255,255,255,.9)', backdropFilter:'blur(14px)',
      borderBottom:'1px solid var(--border-2)', padding:`0 ${px}px` }}>
      <div style={{ maxWidth:1200, margin:'0 auto', display:'flex', alignItems:'center', height: isMobile ? 60 : 70 }}>
        <Logo />
        <div style={{ marginLeft:'auto', display:'flex', alignItems:'center', gap:10 }}>
          <a href="#features" style={{ fontFamily:'var(--font-sans)', fontSize:14, fontWeight:600,
            color:'var(--fg-2)', textDecoration:'none', padding:'8px 12px',
            display: isMobile ? 'none' : 'block' }}>Features</a>
          <a href="#notify"
            style={{ padding:'10px 20px', borderRadius:9, background:'var(--pulse-500)', color:'#fff',
              fontFamily:'var(--font-sans)', fontWeight:700, fontSize:14, textDecoration:'none',
              boxShadow:'var(--shadow-pulse)', transition:'background .15s' }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--pulse-600)'}
            onMouseLeave={e => e.currentTarget.style.background = 'var(--pulse-500)'}>
            Get notified
          </a>
        </div>
      </div>
    </nav>

    {/* ── Hero ── */}
    <section style={{ padding: isMobile ? `64px ${px}px 56px` : '104px 48px 100px',
      position:'relative', overflow:'hidden', background:'var(--bg-surface)' }}>
      {/* Subtle teal radial glow */}
      <div style={{ position:'absolute', top:-240, left:'50%', transform:'translateX(-50%)',
        width:1200, height:800,
        background:'radial-gradient(closest-side,rgba(16,182,168,.07),transparent)',
        pointerEvents:'none' }} />

      <div style={{ maxWidth:1200, margin:'0 auto', display:'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: isMobile ? 44 : 88,
        alignItems:'center', position:'relative' }}>

        {/* Left: copy */}
        <div>
          {/* Eyebrow badge */}
          <div style={{ display:'inline-flex', alignItems:'center', gap:8,
            background:'var(--bg-tint)', border:'1px solid var(--pulse-200)',
            borderRadius:999, padding:'6px 14px', marginBottom:24 }}>
            <span style={{ width:7, height:7, borderRadius:'50%', background:'var(--pulse-500)',
              display:'inline-block', animation:'beatpulse 2.4s ease-in-out infinite' }} />
            <span style={{ fontFamily:'var(--font-sans)', fontSize:11.5, fontWeight:600,
              color:'var(--pulse-800)', textTransform:'uppercase', letterSpacing:'.07em' }}>
              Early access · Join the waitlist
            </span>
          </div>

          <h1 style={{ fontFamily:'var(--font-display)', fontWeight:700,
            fontSize:'clamp(40px,4.5vw,60px)', lineHeight:1.04,
            letterSpacing:'-.025em', color:'var(--fg-1)', margin:'0 0 22px', textWrap:'pretty' }}>
            Keep the <span style={{ color:'var(--pulse-600)' }}>pulse</span> of<br />your cleaning business
          </h1>

          <p style={{ fontFamily:'var(--font-sans)', fontSize:18, lineHeight:1.7,
            color:'var(--fg-2)', margin:'0 0 36px', maxWidth:'44ch', textWrap:'pretty' }}>
            Scheduling, recurring jobs, crews, clients, and payroll — on one calm, fast dashboard.
            Sign up to be the first to know when early access opens.
          </p>

          <EmailForm id="notify" />

          <div style={{ display:'flex', gap:22, marginTop:16, flexWrap:'wrap' }}>
            {['No spam, ever','No credit card required','Founding member pricing for early signups'].map(t => (
              <span key={t} style={{ display:'flex', alignItems:'center', gap:6,
                fontFamily:'var(--font-sans)', fontSize:12.5, color:'var(--fg-3)' }}>
                <Icon name="check" size={13} color="var(--pulse-500)" />{t}
              </span>
            ))}
          </div>
        </div>

        {/* Right: product preview */}
        <div style={{ position:'relative', minWidth:0 }}>
          <div style={{ position:'absolute', inset:-3, borderRadius:22,
            background:'var(--bg-tint)', zIndex:0 }} />
          <div style={{ position:'relative', zIndex:1, padding:10 }}>
            <ProductPreview />
          </div>
        </div>
      </div>
    </section>



    {/* ── Features ── */}
    <section id="features" style={{ padding: isMobile ? `64px ${px}px` : '96px 48px', background:'#fff' }}>
      <div style={{ maxWidth:1200, margin:'0 auto' }}>
        <div style={{ textAlign:'center', marginBottom:56 }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8,
            background:'var(--bg-tint)', border:'1px solid var(--pulse-200)',
            borderRadius:999, padding:'5px 14px', marginBottom:18 }}>
            <Icon name="layout-grid" size={12} color="var(--pulse-600)" />
            <span style={{ fontFamily:'var(--font-sans)', fontSize:11.5, fontWeight:600,
              color:'var(--pulse-800)', textTransform:'uppercase', letterSpacing:'.07em' }}>
              What's coming
            </span>
          </div>
          <h2 style={{ fontFamily:'var(--font-display)', fontWeight:700,
            fontSize:'clamp(28px,3.5vw,42px)', letterSpacing:'-.02em',
            margin:'0 0 14px', color:'var(--fg-1)' }}>
            Everything it takes to run the day
          </h2>
          <p style={{ fontFamily:'var(--font-sans)', fontSize:17, color:'var(--fg-2)',
            maxWidth:'46ch', margin:'0 auto' }}>
            Stop stitching together a calendar, a spreadsheet, and a group chat.
          </p>
        </div>

        <div style={{ display:'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(3,1fr)', gap:20 }}>
          {features.map(([ic,title,desc], i) => {
            const isOrphan = !isMobile && features.length % 3 === 1 && i === features.length - 1;
            return (
              <div key={title}
                style={{ background:'var(--bg-surface)', border:'1px solid var(--border-1)',
                  borderRadius:16, padding:26, boxShadow:'var(--shadow-sm)',
                  transition:'transform .2s var(--ease-out), box-shadow .2s var(--ease-out)',
                  cursor:'default',
                  gridColumn: isOrphan ? '2' : undefined }}
                onMouseEnter={e => { e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow='var(--shadow-md)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow='var(--shadow-sm)'; }}>
                <div style={{ width:44, height:44, borderRadius:11, background:'var(--bg-tint)',
                  display:'flex', alignItems:'center', justifyContent:'center', marginBottom:17 }}>
                  <Icon name={ic} size={20} color="var(--pulse-600)" />
                </div>
                <div style={{ fontFamily:'var(--font-sans)', fontWeight:700, fontSize:16,
                  marginBottom:8, color:'var(--fg-1)' }}>{title}</div>
                <div style={{ fontFamily:'var(--font-sans)', fontSize:14, lineHeight:1.65,
                  color:'var(--fg-2)' }}>{desc}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>

    {/* ── Founding offer / CTA ── */}
    <section id="notify" style={{ background:'var(--bg-tint)',
      borderTop:'1px solid var(--pulse-200)', borderBottom:'1px solid var(--pulse-200)',
      padding: isMobile ? `64px ${px}px` : '88px 48px' }}>
      <div style={{ maxWidth:660, margin:'0 auto', textAlign:'center' }}>
        <div style={{ width:52, height:52, borderRadius:14, background:'#fff',
          border:'1px solid var(--pulse-200)', display:'flex', alignItems:'center',
          justifyContent:'center', margin:'0 auto 22px', boxShadow:'var(--shadow-sm)' }}>
          <Icon name="star" size={24} color="var(--pulse-500)" />
        </div>

        <div style={{ display:'inline-flex', alignItems:'center', gap:8,
          background:'#fff', border:'1px solid var(--pulse-200)',
          borderRadius:999, padding:'5px 14px', marginBottom:20 }}>
          <span style={{ fontFamily:'var(--font-sans)', fontSize:11.5, fontWeight:600,
            color:'var(--pulse-800)', textTransform:'uppercase', letterSpacing:'.07em' }}>
            Founding member offer
          </span>
        </div>

        <h2 style={{ fontFamily:'var(--font-display)', fontWeight:700,
          fontSize:'clamp(26px,3vw,40px)', letterSpacing:'-.02em',
          color:'var(--fg-1)', margin:'0 0 16px', textWrap:'pretty' }}>
          Lock in 40% off — for 2 years
        </h2>

        <p style={{ fontFamily:'var(--font-sans)', fontSize:17, lineHeight:1.7,
          color:'var(--fg-2)', maxWidth:'44ch', margin:'0 auto 34px', textWrap:'pretty' }}>
          The 1st 50 companies to sign up get founding member pricing:<br />
          your first <b>60 days free</b>, then <b>40% off every month</b> for the next 2 years.<br />
          Sign up now to hold your spot.
        </p>

        <EmailForm style={{ maxWidth:520, margin:'0 auto' }} label="Claim founding pricing" />

        <p style={{ fontFamily:'var(--font-sans)', fontSize:12.5, color:'var(--fg-3)',
          marginTop:14 }}>
          No credit card. No commitment. We'll notify you the moment early access opens.
        </p>
      </div>
    </section>

    {/* ── Footer ── */}
    <footer style={{ background:'var(--bg-ink)', padding: isMobile ? `28px ${px}px` : '36px 48px' }}>
      <div style={{ maxWidth:1200, margin:'0 auto', display:'flex',
        flexDirection: isMobile ? 'column' : 'row', gap: isMobile ? 16 : 0,
        alignItems: isMobile ? 'flex-start' : 'center', justifyContent:'space-between' }}>
        <Logo dark />
        <span style={{ fontFamily:'var(--font-sans)', fontSize:13, color:'var(--fg-on-dark-2)' }}>
          © 2026 MaidPulse, Inc. ·{' '}
          <a href="#" style={{ color:'var(--fg-on-dark-2)', textDecoration:'none', display: 'none' }}>Privacy</a>
        </span>
      </div>
    </footer>
  </div>
  );
};

createRoot(document.getElementById('root')).render(<Page />);
