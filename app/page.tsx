"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { portfolioData } from "../src/data/portfolioData";

const { personal, copy, about, socials, projects, experience, certifications, skills, education } = portfolioData;

type ModalId = "about" | "work" | "experience" | "toolkit" | "contact" | "education" | "socials";
type SocialIconName = (typeof portfolioData.socials)[number]["icon"] | "graduation";

function BrandIcon({ name }: { name: SocialIconName }) {
  const common = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  if (name === "github") return <svg {...common} fill="currentColor" stroke="none"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.75 2.18 3.17 1.55.1-.72.4-1.2.73-1.47-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.1-1.43 3.04-1.14 3.04-1.14.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3 0 4.29-2.61 5.24-5.1 5.51.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>;
  if (name === "linkedin") return <svg {...common} fill="currentColor" stroke="none"><path d="M5.1 3.2a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM3.3 9h3.6v11.7H3.3V9Zm5.8 0h3.45v1.6h.05a3.8 3.8 0 0 1 3.42-1.88c3.66 0 4.34 2.4 4.34 5.51v6.47h-3.6v-5.74c0-1.37-.02-3.13-1.91-3.13s-2.2 1.5-2.2 3.03v5.84H9.1V9Z"/></svg>;
  if (name === "mail") return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>;
  if (name === "resume") return <svg {...common}><path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M14 3v6h5M9 13h6M9 17h6"/></svg>;
  if (name === "graduation") return <svg {...common}><path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c3.5 2.7 8.5 2.7 12 0v-5M22 9v6"/></svg>;
  return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>;
}
function Arrow({ diagonal = false }: { diagonal?: boolean }) { return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>; }
function CopyIcon() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h2"/></svg>; }
function Card({ children, className = "", id, delay = 0, modal, onOpen }: { children: React.ReactNode; className?: string; id?: string; delay?: number; modal?: ModalId; onOpen?: (id: ModalId) => void }) {
  const open = () => modal && onOpen?.(modal);
  return <motion.section id={id} className={`card ${modal ? "card-clickable" : ""} ${className}`} role={modal ? "button" : undefined} tabIndex={modal ? 0 : undefined}
    onClick={e => { if ((e.target as HTMLElement).closest("a,button")) return; open(); }}
    onKeyDown={e => { if (modal && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(); } }}
    aria-haspopup={modal ? "dialog" : undefined}
    initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
    transition={{ duration: .45, delay, ease: [.2, .8, .2, 1] }}
    whileHover={modal ? { y: -2 } : undefined}>{children}</motion.section>;
}
function MiniLabel({ children }: { children: React.ReactNode }) { return <p className="mini-label">{children}</p>; }

export default function Home() {
  const [light, setLight] = useState(false);
  const [active, setActive] = useState<ModalId | null>(null);
  const [copied, setCopied] = useState(false);
  const [cursor, setCursor] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const saved = localStorage.getItem("kavya-theme");
    if (saved) setLight(saved === "light");
    const move = (e: MouseEvent) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
    localStorage.setItem("kavya-theme", light ? "light" : "dark");
  }, [light]);
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setActive(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1900);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  }

  return <main className="page-shell">
    <motion.div className="cursor" animate={{ x: cursor.x, y: cursor.y }} transition={{ type: "spring", damping: 30, stiffness: 500 }} />
    <header className="topbar">
      <a className="brand" href="#top"><span className="brand-mark">{personal.monogram}</span><span>{personal.name.toUpperCase()}<small>{copy.brandCaption} · {personal.portfolioYear}</small></span></a>
      <nav aria-label={copy.mainNavigation}><button onClick={() => setActive("about")}>{copy.navAbout}</button><button onClick={() => setActive("work")}>{copy.navWork}</button><button onClick={() => setActive("experience")}>{copy.navExperience}</button><button onClick={() => setActive("contact")}>{copy.navContact}</button></nav>
      <button className="theme-button" onClick={() => setLight(v => !v)} aria-label={light ? copy.themeSwitchToDark : copy.themeSwitchToLight}>{light ? "☾" : "☼"}<span>{light ? copy.themeDark : copy.themeLight}</span></button>
    </header>

    <div className="grid" id="top">
      <Card className="hero" modal="about" onOpen={setActive} delay={.03}>
        <div className="hero-status"><span className="live-dot"/>{personal.availability.toUpperCase()}<span className="hero-location">{personal.location.toUpperCase()}</span></div>
        <div className="hero-copy-block"><p className="kicker">{personal.title.toUpperCase()}</p><h1>{copy.heroGreeting} {personal.name}</h1><p className="hero-copy">{personal.bio}</p></div>
        <div className="hero-footer"><span>{copy.heroFooterLocation}</span><span>{copy.aboutMe.toUpperCase()} <Arrow diagonal/></span></div>
      </Card>

      <Card className="main-projects" modal="work" onOpen={setActive} delay={.06}>
        <div className="card-head"><span>{copy.workLabel}</span><span>{String(projects.length).padStart(2, "0")} {copy.projectsCountLabel}</span></div>
        <div className="main-projects-title"><h2>{copy.workTitle}</h2><span className="main-projects-arrow"><Arrow diagonal/></span></div>
        <div className="main-project-list">{projects.map(p => <div className="main-project-row" key={p.id}><span className="project-number">{p.number}</span><span className="main-project-copy"><strong>{p.title}</strong><span>{p.oneLineSummary}</span></span></div>)}</div>
      </Card>

      <Card className="social-card" modal="socials" onOpen={setActive} delay={.12}>
        <div className="utility-grid">
          {socials.map(s => <a key={s.id} className="social-tile" data-tip={s.label} href={s.href} aria-label={s.label} title={s.label} target={s.external ? "_blank" : undefined} rel={s.external ? "noreferrer" : undefined} download={"download" in s ? s.download : undefined}><BrandIcon name={s.icon}/></a>)}
          <button className="social-tile utility-button" data-tip={light ? copy.themeSwitchToDark : copy.themeSwitchToLight} aria-label={light ? copy.themeSwitchToDark : copy.themeSwitchToLight} onClick={() => setLight(v => !v)}>{light ? <span>☾</span> : <span>☼</span>}</button>
          <button className="social-tile utility-button" data-tip={copy.educationTooltip} aria-label={copy.educationTooltip} onClick={() => setActive("education")}><BrandIcon name="graduation"/></button>
        </div>
      </Card>

      <Card className="about-teaser" modal="about" onOpen={setActive} delay={.15}>
        <div className="about-teaser-mark"><strong>{personal.monogram}<span>.</span></strong></div>
        <div className="about-teaser-label"><span>{copy.aboutMe}</span><Arrow diagonal/></div>
        <p className="about-teaser-subtitle">{copy.aboutSubtitle}</p>
      </Card>

      <Card className="contact-card" modal="contact" onOpen={setActive} delay={.21}>
        <div className="contact-copy"><p className="mini-label">{copy.contactEyebrow}</p><h2>{copy.contactTitle}</h2><p>{copy.contactDescription}</p><button className="copy-button" onClick={copyEmail}>{copied ? copy.copied : copy.copyEmail}<span>{copied ? "✓" : <CopyIcon/>}</span></button><a className="contact-email" href={`mailto:${personal.email}`}>{personal.email} <Arrow diagonal/></a></div>
        <span className="contact-index">{personal.name.toUpperCase()} · {personal.portfolioYear}</span>
      </Card>

      <Card className="experience-card" modal="experience" onOpen={setActive} delay={.24}>
        <div className="card-head"><span>{copy.experienceCardLabel}</span><button onClick={() => setActive("experience")} aria-label={copy.experienceModalButton}>↗</button></div>
        <div className="experience-preview"><h2>{copy.experienceCardTitle}</h2><div className="experience-lines">{experience.map(item=><div className="experience-line" key={item.title}><span>{item.title}</span><time>{item.dates}</time></div>)}</div></div>
        <div className="experience-footer"><span>{String(experience.length).padStart(2, "0")} {copy.rolesCount}</span><span>{String(certifications.length).padStart(2, "0")} {copy.certificationFooter}</span></div>
      </Card>

      <Card className="toolkit" modal="toolkit" onOpen={setActive} delay={.27}>
        <div className="card-head"><span>{copy.toolkitLabel}</span><span>{String(skills.all.length).padStart(2, "0")} {copy.toolkitCountLabel}</span></div><div className="toolkit-title"><h2>{copy.toolkitTitle}</h2><button onClick={() => setActive("toolkit")} aria-label={copy.skillsModalButton}>↗</button></div>
        <div className="skill-cloud">{skills.all.map((skill, index)=><span className={index===0?"skill-pill featured":"skill-pill"} key={skill}>{skill}</span>)}</div>
      </Card>
    </div>

    <AnimatePresence>
      {active && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => { if (e.target === e.currentTarget) setActive(null); }}>
        <motion.button className="modal-close" aria-label={copy.closeModal} onClick={() => setActive(null)} initial={{ y: -12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }}>×</motion.button>
        <motion.div className={`modal-grid modal-${active}`} role="dialog" aria-modal="true" initial={{ opacity: 0, y: 18, scale: .985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: .985 }} onMouseDown={e => e.stopPropagation()}>
          {active === "about" && <>
            <section className="modal-card about-story"><MiniLabel>{copy.aboutLabel}</MiniLabel><h2>{copy.aboutTitle}</h2><p>{about.story}</p><MiniLabel>{copy.currentFocusLabel}</MiniLabel><p>{about.currentFocus}</p></section>
            <section className="modal-card stack-card"><div className="card-head"><span>{copy.aboutStackLabel}</span><span>{String(about.stackBadges.length).padStart(2, "0")} {copy.modalToolsCount}</span></div><h3>{copy.aboutStackTitle}</h3><div className="stack-chips">{about.stackBadges.map(item => <span className="stack-chip" key={item}>{item}</span>)}</div></section>
            <section className="modal-card modal-cta"><MiniLabel>{copy.aboutCtaLabel}</MiniLabel><h3>{copy.aboutCtaTitle}</h3><button className="copy-button" onClick={copyEmail}>{copied ? copy.copied : copy.copyEmail} <span>{copied ? "✓" : <CopyIcon />}</span></button></section>
            <section className="modal-card modal-experience"><div className="card-head"><span>{copy.modalExperienceTitle}</span><span>{String(experience.length).padStart(2, "0")} {copy.rolesCount}</span></div>{experience.map(item => <div className="modal-role" key={item.title}><div><h3>{item.title} · {item.company}</h3></div><time>{item.dates}</time></div>)}</section>
          </>}

          {active === "work" && <>
            <header className="modal-heading"><MiniLabel>{copy.workModalLabel} · {String(projects.length).padStart(2, "0")} {copy.projectsCountLabel}</MiniLabel><h2>{copy.workTitle}</h2><p>{copy.workIntro}</p></header>
            {projects.map(project => <article className="modal-card modal-project" key={project.id}><div className="modal-project-heading"><span className="project-number">{project.number}</span><div className="project-actions">{project.liveUrl && <a className="project-action" href={project.liveUrl} target="_blank" rel="noreferrer">{copy.liveSite}<Arrow diagonal/></a>}{project.githubUrl ? <a className="project-action" href={project.githubUrl} target="_blank" rel="noreferrer">{copy.github}<Arrow diagonal/></a> : project.showGithubButton && <button className="project-action project-action-pending" type="button" disabled>{copy.github}</button>}</div></div><h3>{project.title}</h3><p>{project.oneLineSummary}</p>{project.bullets.length > 0 ? <ul className="modal-project-bullets">{project.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul> : <><MiniLabel>{copy.architectureLabel}</MiniLabel><p className="project-highlight">{project.architectureHighlight}</p></>}<div className="project-tags">{project.techStack.map(tag => <span key={tag}>{tag}</span>)}</div></article>)}
          </>}

          {active === "experience" && <>
            <section className="modal-card exp-detail"><div className="card-head"><span>{copy.modalExperienceTitle}</span><span>{copy.yearsRange}</span></div><h2>{copy.experienceModalTitle}</h2>{experience.map(item => <article className="exp-entry" key={item.title}><div className="exp-entry-head"><div><h3>{item.title}</h3><p>{item.company} · {item.location}</p></div><time>{item.dates}</time></div><ul>{item.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul></article>)}</section>
            <section className="modal-card cert-detail"><div className="card-head"><span>{copy.modalCertificationsTitle}</span><span>{String(certifications.length).padStart(2, "0")}</span></div><h2>{copy.certificationsTitle}</h2><div className="modal-cert-list">{certifications.map((certification, i) => <div className="modal-cert" key={certification}><span>{String(i + 1).padStart(2, "0")}</span><p>{certification}</p></div>)}</div></section>
          </>}

          {active === "toolkit" && <>
            <header className="modal-heading"><MiniLabel>{copy.toolkitModalLabel} · {String(skills.all.length).padStart(2, "0")} {copy.toolkitCountLabel}</MiniLabel><h2>{copy.toolkitModalTitle}</h2><p>{copy.toolkitIntro}</p></header>
            {skills.categories.map(group => <section className="modal-card skill-group" key={group.title}><MiniLabel>{group.title.toUpperCase()}</MiniLabel><div className="skill-cloud">{group.items.map((skill, i) => <span className={i === 0 ? "skill-pill featured" : "skill-pill"} key={skill}>{skill}</span>)}</div></section>)}
          </>}

          {active === "contact" && <><section className="modal-card contact-modal-intro"><MiniLabel>{copy.contactModalEyebrow}</MiniLabel><h2>{copy.contactTitle}</h2><p>{copy.contactIntro}</p></section><section className="modal-card contact-modal-action"><MiniLabel>{copy.directContact}</MiniLabel><h3>{copy.contactAction}</h3><button className="copy-button" onClick={copyEmail}>{copied ? copy.copied : copy.copyEmail} <span>{copied ? "✓" : <CopyIcon />}</span></button><a className="email-link" href={`mailto:${personal.email}`}>{personal.email} <Arrow diagonal /></a><AnimatePresence>{copied && <motion.span className="modal-toast" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{copy.copiedToast}</motion.span>}</AnimatePresence></section></>}

          {active === "education" && <section className="modal-card education-detail"><MiniLabel>{copy.educationModalLabel} · {education.years}</MiniLabel><div className="education-mark-large">{education.degree.split(" ")[0]}</div><h2>{education.degree.replace("B.E. ", "")}</h2><p>{education.institution}</p><span>{education.location}</span></section>}

          {active === "socials" && <><header className="modal-heading"><MiniLabel>{copy.findMe}</MiniLabel><h2>{copy.findMeTitle}</h2><p>{copy.elsewhereIntro}</p></header>{socials.map(s => <a className="modal-card social-detail" key={s.id} href={s.href} target={s.external ? "_blank" : undefined} rel={s.external ? "noreferrer" : undefined} download={"download" in s ? s.download : undefined}><span className="modal-social-icon"><BrandIcon name={s.icon} /></span><span>{s.label}</span><Arrow diagonal /></a>)}</>}
        </motion.div>
      </motion.div>}
    </AnimatePresence>
  </main>;
}
