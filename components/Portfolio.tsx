'use client';
import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, ArrowRight, Cpu, GraduationCap, Code2, ShieldCheck, Boxes, Trophy, Menu, X, Globe2, Send, Sparkles } from 'lucide-react';
import { content } from '@/lib/content';

const icons = [GraduationCap, Cpu, Code2, ShieldCheck, Boxes, Trophy];

export default function Portfolio() {
  const [lang, setLang] = useState<'tr'|'en'>('tr');
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const t = content[lang];
  const ids = ['about','expertise','projects','achievements','experience','contact'];

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setStatus('');
    const form = e.currentTarget;
    const formData = new FormData(form);
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    try {
      if (!accessKey) throw new Error('Web3Forms access key is not configured');
      // Honeypot: ignore automated submissions without contacting the provider.
      if (String(formData.get('website') ?? '').trim()) {
        setStatus(t.success);
        form.reset();
        return;
      }
      formData.delete('website');
      formData.append('access_key', accessKey);
      formData.append('from_name', 'Kamil Aydın Portfolio');
      formData.set('subject', `Web sitesi iletişim: ${String(formData.get('subject') ?? '')}`);
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        console.error('Web3Forms submission failed:', json);
        setStatus(t.error);
        return;
      }
      setStatus(t.success);
      form.reset();
    } catch (error) {
      console.error('Contact form error:', error);
      setStatus(t.error);
    }
    finally { setBusy(false); }
  }

  return <main>
    <header className="site-header"><a className="brand" href="#top" aria-label="Kamil Aydın ana sayfa"><span className="brand-mark">KA<span>.</span></span><span className="brand-name">KAMİL AYDIN<small>EDUCATOR · INNOVATOR</small></span></a>
      <nav className={menuOpen?'nav nav-open':'nav'}>{t.nav.map((n,i)=><a key={n} href={`#${ids[i]}`} onClick={()=>setMenuOpen(false)}>{n}</a>)}</nav>
      <div className="header-actions"><button className="lang-switch" onClick={()=>setLang(lang==='tr'?'en':'tr')} aria-label="Change language"><Globe2 size={15}/>{lang==='tr'?'EN':'TR'}</button><a className="header-cta" href="#contact">{t.contact}<ArrowUpRight size={15}/></a><button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Menüyü aç/kapat">{menuOpen?<X/>:<Menu/>}</button></div>
    </header>

    <section className="hero" id="top"><div className="hero-grid"/><div className="hero-content"><div className="eyebrow"><span className="live-dot"/>{t.eyebrow}</div><h1>{t.headline.split('\n').map((line,i)=><span key={i}>{line}{i===0&&<br/>}</span>)}</h1><p className="hero-intro">{t.intro}</p><div className="hero-buttons"><a className="button button-primary" href="#projects">{t.work}<ArrowUpRight size={17}/></a><a className="button button-ghost" href="#contact">{t.contact}<ArrowDownRight size={17}/></a></div><div className="hero-meta"><span>KOCAELİ · TÜRKİYE</span><span className="meta-line"/><span>OPEN TO COLLABORATION</span></div></div>
      <div className="hero-visual hero-portrait-wrap"><div className="portrait-halo"/><div className="portrait-frame"><img src="/kamil-aydin.webp" alt="Kamil Aydın — Eğitimci ve teknoloji tasarımcısı" fetchPriority="high"/><div className="portrait-caption"><span className="live-dot"/> KAMIL AYDIN <small>EDUCATOR · INNOVATOR</small></div></div><div className="portrait-tag tag-a"><Code2 size={16}/> DESIGN & BUILD</div><div className="portrait-tag tag-b"><Sparkles size={16}/> LEARN BY DOING</div><div className="visual-index">01 <i>/ 05</i></div></div>
      <div className="hero-bottom"><div className="scroll-cue"><span/>SCROLL TO EXPLORE</div><div className="hero-stats"><div><b>20<span>+</span></b><small>{t.stat1}</small></div><div><b>06</b><small>{t.stat2}</small></div><div><b>∞</b><small>{t.stat3}</small></div></div></div>
    </section>

    <section className="section about-section" id="about"><div className="section-kicker"><span>01 / {t.nav[0].toUpperCase()}</span><span className="kicker-line"/></div><div className="about-layout"><div><p className="overline">A LITTLE ABOUT ME</p><h2>{t.aboutTitle}</h2></div><div className="about-copy"><p>{t.aboutText}</p><a className="text-link" href="https://www.robkod.org/ekibimiz/" target="_blank" rel="noreferrer">ROBKOD’daki çalışmalarım <ArrowUpRight size={16}/></a></div></div><div className="about-strip"><div><span className="strip-number">01</span><b>TEACH</b><small>Bilgiyi paylaş</small></div><div><span className="strip-number">02</span><b>DESIGN</b><small>Fikri şekillendir</small></div><div><span className="strip-number">03</span><b>BUILD</b><small>Çalışanı üret</small></div><div><span className="strip-number">04</span><b>INSPIRE</b><small>Birlikte geliş</small></div></div></section>

    <section className="section expertise-section" id="expertise"><div className="section-kicker"><span>02 / {t.nav[1].toUpperCase()}</span><span className="kicker-line"/></div><div className="section-heading"><h2>{t.expertiseTitle}</h2><p>Curiosity connects everything.</p></div><div className="expertise-grid">{t.expertise.map((item,i)=>{const Icon=icons[i];return <article className="expertise-card" key={item[0]}><div className="card-top"><span>{item[2]}</span><Icon size={22}/></div><h3>{item[0]}</h3><p>{item[1]}</p><div className="card-arrow"><ArrowUpRight size={17}/></div></article>})}</div></section>

    <section className="section projects-section" id="projects"><div className="section-kicker"><span>03 / {t.nav[2].toUpperCase()}</span><span className="kicker-line"/></div><div className="section-heading"><div><h2>{t.projectsTitle}</h2><p>{t.projectsSub}</p></div><span className="project-count">SELECTED WORK / 06</span></div><div className="projects-grid">{t.projects.map((p,i)=><article className={`project-card project-${i+1}`} key={p[0]}><div className="project-art"><div className="art-grid"/><span className="project-art-index">0{i+1}</span><div className={`art-symbol symbol-${i+1}`}>{i===0?<Cpu/>:i===1?<ArrowRight/>:i===2?<Sparkles/>:i===3?<Boxes/>:i===4?<Trophy/>:<GraduationCap/>}</div><span className="art-label">{p[3]}</span></div><div className="project-info"><div><span className="project-type">{p[1]}</span><h3>{p[0]}</h3><p>{p[2]}</p></div><span className="project-link"><ArrowUpRight size={18}/></span></div></article>)}</div></section>

    <section className="section achievements-section" id="achievements"><div className="section-kicker"><span>04 / {t.nav[3].toUpperCase()}</span><span className="kicker-line"/></div><div className="section-heading"><div><h2>{t.achievementsTitle}</h2><p>{t.achievementsSub}</p></div><span className="project-count">COMPETITION RECORD</span></div><div className="achievement-grid">{t.achievements.map((item,i)=><article className="achievement-card" key={`${item[0]}-${item[1]}`}><div className="achievement-top"><span>{item[0]}</span><span>0{i+1}</span></div><h3>{item[1]}</h3><p>{item[2]}</p><div className="achievement-bottom"><span>{item[3]}</span><a href={item[4]} target="_blank" rel="noreferrer">{lang==='tr'?'Kaynağı gör':'View source'} <ArrowUpRight size={14}/></a></div></article>)}</div><div className="publication-wrap"><div className="publication-cover"><span>RASPBERRY PI</span><b>PICO<br/>SANATI</b><small>MICROCONTROLLER · MAKING · EDUCATION</small><i>RP2040</i></div><div className="publication-copy"><p className="overline">{t.publicationTitle}</p><h3>{t.bookTitle}</h3><p className="publication-authors">{t.bookAuthors}</p><p className="publication-meta">{t.bookMeta}</p><p>{t.bookDescription}</p><a className="text-link" href="https://market.samm.com/pico-sanati" target="_blank" rel="noreferrer">{t.bookLink} <ArrowUpRight size={16}/></a></div></div></section>

    <section className="section experience-section" id="experience"><div className="section-kicker"><span>05 / {t.nav[4].toUpperCase()}</span><span className="kicker-line"/></div><div className="experience-layout"><div><h2>{t.experienceTitle}</h2><p className="experience-lead">{t.credentialsText}</p><div className="credential"><span className="credential-icon"><GraduationCap/></span><div><b>{t.credentials}</b><p>{lang==='tr'?'Sakarya Üniversitesi':'Sakarya University'} · {lang==='tr'?'Elektronik Öğretmenliği ve Bilişim Teknolojileri':'Electronics Education & Information Technologies'}</p></div></div></div><div className="timeline">{t.timeline.map((item,i)=><div className="timeline-item" key={item[0]}><span className="timeline-dot"/><span className="timeline-date">{item[0]}</span><div><h3>{item[1]}</h3><p>{item[2]}</p></div></div>)}</div></div><div className="collab-band"><span>LET’S CREATE SOMETHING MEANINGFUL</span><div><h3>{t.collab}</h3><p>{t.collabText}</p></div><a href="#contact"><ArrowUpRight/></a></div></section>

    <section className="section contact-section" id="contact"><div className="section-kicker"><span>06 / {t.nav[5].toUpperCase()}</span><span className="kicker-line"/></div><div className="contact-layout"><div className="contact-copy"><p className="overline">START A CONVERSATION</p><h2>{t.contactTitle}</h2><p>{t.contactText}</p><div className="contact-direct"><span className="direct-icon"><Send size={17}/></span><div><small>PROFESSIONAL NETWORK</small><a href="https://www.linkedin.com/in/kamil-aydin/" target="_blank" rel="noreferrer">LinkedIn üzerinden bağlantı kur <ArrowUpRight size={14}/></a><a href="mailto:kamilaydin41@gmail.com">kamilaydin41@gmail.com <ArrowUpRight size={14}/></a></div></div></div><form className="contact-form" onSubmit={submit}><div className="form-row"><label>{t.name}<input name="name" required minLength={2} maxLength={100} placeholder=""/></label><label>{t.email}<input name="email" type="email" required maxLength={200} placeholder=""/></label></div><label>{t.subject}<input name="subject" required minLength={3} maxLength={150}/></label><label>{t.message}<textarea name="message" required minLength={10} maxLength={4000} rows={5}/></label><label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label><button className="button button-primary submit-button" disabled={busy}>{busy?t.sending:t.send}<ArrowUpRight size={17}/></button>{status&&<p className="form-status" role="status">{status}</p>}<p className="privacy-note">Your details are used only to respond to your message.</p></form></div></section>

    <footer className="footer"><a className="brand" href="#top"><span className="brand-mark">KA<span>.</span></span><span className="brand-name">KAMİL AYDIN<small>EDUCATOR · INNOVATOR</small></span></a><p>{t.footer}</p><div className="footer-right"><a href="https://www.robkod.org/" target="_blank" rel="noreferrer">ROBKOD <ArrowUpRight size={13}/></a><a href="https://izmiteml.meb.k12.tr/" target="_blank" rel="noreferrer">İZMİT MTAL <ArrowUpRight size={13}/></a><span>© {new Date().getFullYear()} Kamil Aydın</span></div></footer>
  </main>;
}
