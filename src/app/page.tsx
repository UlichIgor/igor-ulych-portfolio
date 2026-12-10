"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown, ArrowDownRight, ArrowUpRight, Asterisk, Code2,
  Dribbble, Facebook, Figma, Github, Instagram, Send, Layers3, MoveUpRight,
  Palette, Sparkles, WandSparkles, X,
} from "lucide-react";

const projects = [
  { id: "01", name: "Feast Sushi", type: "E-commerce experience", year: "2026", category: "commerce", tone: "sushi", tag: "FOOD / DIGITAL BRAND", description: "Сервіс доставки японської кухні з каталогом, кошиком і вдосконаленим мобільним оформленням замовлення.", mark: "FEAST", symbol: "鮨", href: "/projects/feast-sushi", image: "https://raw.githubusercontent.com/UlichIgor/delivery/main/public/images/poster1.webp", alt: "Фірмовий візуал Feast Sushi" },
  { id: "02", name: "BARBERIA · YARO", type: "Brand & booking", year: "2026", category: "branding", tone: "barber", tag: "IDENTITY / BOOKING", description: "Цифрова присутність барбершопу: портфоліо робіт, послуги та онлайн-запис.", mark: "YARO", symbol: "Y.", href: "/projects/barberia-yaro", image: "https://raw.githubusercontent.com/UlichIgor/BARBERIA/main/public/images/barber-hero.jpg", alt: "Головний візуал BARBERIA YARO" },
  { id: "03", name: "Kitchen Shop", type: "E-commerce platform", year: "2026", category: "commerce", tone: "kitchen", tag: "RETAIL / WEB DESIGN", description: "Адаптивний магазин товарів для дому з преміальним Smart Home банером і каталогом розумних пристроїв.", mark: "KITCHEN", symbol: "K.", href: "/projects/kitchen-shop", image: "https://raw.githubusercontent.com/UlichIgor/kitchen-shop/main/public/img/hero-bg.webp", alt: "Візуал магазину Kitchen Shop" },
];

const filters = [{ label: "Усі", value: "all" }, { label: "E-commerce", value: "commerce" }, { label: "Branding", value: "branding" }];
const services = [
  { no: "01", title: "Digital design", desc: "Візуальна концепція, UI/UX, артдирекшн та дизайн-системи.", icon: Palette },
  { no: "02", title: "Web development", desc: "Швидкі, адаптивні та доступні вебсайти й цифрові продукти.", icon: Code2 },
  { no: "03", title: "Creative development", desc: "Анімація, мікровзаємодії та нестандартні візуальні рішення.", icon: WandSparkles },
  { no: "04", title: "Digital experiences", desc: "Цілісні онлайн-досвіди від першої ідеї до запуску.", icon: Layers3 },
];
const stack = ["NEXT.JS", "REACT", "TYPESCRIPT", "JAVASCRIPT", "CSS / SCSS", "FIGMA", "GSAP", "SUPABASE"];
const tickerPhrase = "DESIGN ✳ CODE ✳ CREATE ✳ REPEAT ✳";

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: reduce ? 0 : 0.72, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [filter, setFilter] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const visibleProjects = useMemo(() => projects.filter((project) => filter === "all" || project.category === filter), [filter]);

  return (
    <main>
      <div className="noise" aria-hidden="true" />
      <header className="site-header wrap">
        <Link className="wordmark" href="/" aria-label="IGOR ULYCH home">IGOR ULYCH<span>®</span></Link>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Головна навігація">
          <Link href="/projects" onClick={() => setMenuOpen(false)}>Проєкти <span>01</span></Link>
          <Link href="/about" onClick={() => setMenuOpen(false)}>Про мене <span>02</span></Link>
          <Link href="/services" onClick={() => setMenuOpen(false)}>Послуги <span>03</span></Link>
        </nav>
        <Link className="header-cta" href="/contact">Обговорити проєкт <ArrowUpRight size={15} /></Link>
        <button className="menu-toggle" aria-label={menuOpen ? "Закрити меню" : "Відкрити меню"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <span><i /><i /></span>}</button>
      </header>

      <section className="hero hero-experiment wrap">
        <div className="hero-kicker"><span className="status-dot" /> INDEPENDENT CREATIVE DEVELOPER <span className="kicker-year">UKRAINE · 2026</span></div>
        <div className="hero-experiment-grid">
          <motion.div className="hero-copy" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.12 } } }}>
            <motion.p className="hero-pretitle" variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: .6 } } }}>DIGITAL DESIGNER / DEVELOPER</motion.p>
            <motion.h1 className="hero-manifesto" variants={{ hidden: { opacity: 0, y: 38 }, show: { opacity: 1, y: 0, transition: { duration: .85, ease: [0.22, 1, .36, 1] } } }}>
              <span>I DESIGN<span className="manifesto-dot">.</span></span>
              <span className="manifesto-outline">I CODE<span className="manifesto-dot">.</span></span>
              <span>I <em>CREATE.</em></span>
            </motion.h1>
            <motion.div className="hero-bottom" variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: .7 } } }}>
              <p className="hero-description">Перетворюю сміливі ідеї на цифрові продукти — поєднуючи <strong>візуальну виразність, технології та увагу до деталей.</strong></p>
              <a href="#work" className="round-link" aria-label="Переглянути проєкти"><ArrowDownRight size={25} /></a>
            </motion.div>
          </motion.div>
          <motion.div className="hero-art hero-art-interactive hero-banner-frame" aria-label="Портфоліо Ігоря Улича — екран дизайнерського телевізора" animate={{ y: [0, -5, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}>
            <div className="hero-tv-screen">
              <Image src="/images/portfolio-hero.webp" alt="Головний візуальний банер портфоліо Ігоря Улича на екрані телевізора" fill priority sizes="(max-width: 650px) 92vw, (max-width: 900px) 46vw, 42vw" className="hero-banner-image" />
              <span className="hero-tv-water-ripple ripple-one" aria-hidden="true" />
              <span className="hero-tv-water-ripple ripple-two" aria-hidden="true" />
              <span className="hero-tv-water-ripple ripple-three" aria-hidden="true" />
            </div>
          </motion.div>
        </div>
        <div className="hero-underbar"><span>DESIGN × CODE × EXPERIENCE</span><span className="hero-scroll">SCROLL TO EXPLORE <ArrowDown size={12} /></span><span>AVAILABLE FOR SELECT PROJECTS <i /></span></div>
        <div className="hero-vertical">INDEPENDENT BY DESIGN — EST. 2026</div>
      </section>

      <div className="ticker" aria-label="Design, code, creativity">
        <div className="ticker-track" aria-hidden="true">{Array.from({ length: 4 }).map((_, copyIndex) => (
          <span className="ticker-run" key={copyIndex}>{Array.from(tickerPhrase).map((character, charIndex) => {
            const sequenceIndex = copyIndex * tickerPhrase.length + charIndex;
            const isSymbol = character === "✳";
            return (
              <motion.span
                className={isSymbol ? "ticker-char ticker-star" : "ticker-char"}
                key={`${copyIndex}-${charIndex}`}
                initial={reducedMotion ? false : { opacity: 0, x: sequenceIndex % 2 === 0 ? -84 : 84, y: sequenceIndex % 3 === 0 ? -48 : 48, rotate: sequenceIndex % 2 === 0 ? -42 : 42, scale: .45, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, filter: "blur(0px)" }}
                viewport={{ once: true, amount: .45 }}
                transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 155, damping: 17, mass: .72, delay: charIndex * .018 + copyIndex * .16 }}
              >{character === " " ? "\u00a0" : character}</motion.span>
            );
          })}</span>
        ))}</div>
      </div>

      <section className="work-section section wrap" id="work">
        <Reveal><div className="section-top"><span className="eyebrow">01 / SELECTED WORK</span><span className="section-note">A FEW THINGS MADE WITH PURPOSE</span></div></Reveal>
        <Reveal delay={.08}><div className="section-heading"><h2>Вибрані<br /><em>проєкти.</em></h2><p>Кожен проєкт — окрема історія. Різні завдання, спільний підхід: увага до деталей і безкомпромісна якість.</p></div></Reveal>
        <Reveal delay={.14}><div className="project-toolbar"><span>ПОКАЗАТИ:</span><div className="filter-list">{filters.map((item) => <button key={item.value} className={filter === item.value ? "filter-button active" : "filter-button"} aria-pressed={filter === item.value} onClick={() => setFilter(item.value)}>{item.label}</button>)}</div><span className="project-count">0{visibleProjects.length} / 03</span></div></Reveal>
        <motion.div className="project-list" layout>
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.article className={index === 0 && filter === "all" ? "project-card project-featured" : "project-card"} key={project.id} layout initial={{ opacity: 0, y: 44 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} exit={{ opacity: 0, y: 20 }} transition={{ duration: reducedMotion ? 0 : .68, delay: reducedMotion ? 0 : index * .12, ease: [0.22, 1, .36, 1] }}>
                <Link className={`project-visual ${project.tone} project-visual-photo`} href={project.href} aria-label={`Відкрити кейс ${project.name}`}>
                  <Image src={project.image} alt={project.alt} fill unoptimized sizes="(max-width: 650px) 100vw, (max-width: 900px) 90vw, 60vw" className="project-photo" />
                  <span className="project-photo-shade" aria-hidden="true" />
                  <div className="visual-grid" />
                  <span className="project-visual-label">{project.tag}</span>
                  <div className="project-visual-center"><span className="project-symbol">{project.symbol}</span><span className="project-wordmark">{project.mark}</span></div>
                  <span className="project-visual-bottom">VIEW CASE STUDY <span><ArrowUpRight size={17} /></span></span>
                  <span className="visual-index">PROJECT / {project.id}</span>
                </Link>
                <div className="project-meta"><span>{project.id} / {project.type.toUpperCase()}</span><span>{project.year}</span></div>
                <div className="project-title"><h3><Link href={`/projects/${project.id === "01" ? "feast-sushi" : project.id === "02" ? "barberia-yaro" : "kitchen-shop"}`}>{project.name}</Link></h3><p>{project.description}</p><span className="project-arrow"><MoveUpRight size={20} /></span></div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <section className="about-section section" id="about">
        <div className="wrap about-grid">
          <Reveal><span className="eyebrow">02 / THE PERSON BEHIND THE PIXELS</span><h2>Дизайн — це<br />не декор.<br /><em>Це відчуття.</em></h2><div className="about-stamp"><span>IGOR<br />ULYCH</span><Asterisk size={42} /></div></Reveal>
          <Reveal className="about-copy" delay={.12}><Asterisk className="about-star" size={38} /><p className="about-lead">Я Ігор — незалежний digital-дизайнер і розробник. Поєдную візуальне мислення з інженерним підходом, щоб створювати не просто красиві сайти, а цілісні цифрові продукти.</p><p>Мені цікаво знаходити нестандартні рішення, працювати з формою, типографікою, рухом і технологіями. Люблю, коли кожна деталь має сенс, а результат працює не лише на екрані, а й для бізнесу.</p><a className="text-link" href="https://t.me/UlichIgor" target="_blank" rel="noopener noreferrer">Познайомимось ближче — напиши мені <Send size={16} /></a></Reveal>
        </div>
      </section>

      <section className="services-section section wrap" id="services">
        <Reveal><div className="section-top"><span className="eyebrow">03 / WHAT I DO</span><span className="section-note">FROM CONCEPT TO REALITY</span></div></Reveal>
        <Reveal delay={.08}><div className="section-heading"><h2>Можу бути<br /><em>корисним.</em></h2><p>Залучаю потрібні інструменти та технології під конкретну задачу — без зайвої складності.</p></div></Reveal>
        <div className="service-list">{services.map(({ no, title, desc, icon: Icon }, index) => <motion.div className="service-row" key={no} initial={reducedMotion ? false : { opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: reducedMotion ? 0 : .68, delay: reducedMotion ? 0 : index * .1, ease: [0.22, 1, .36, 1] }} whileHover={{ x: 8, backgroundColor: "rgba(199,243,107,.035)" }}><span>{no}</span><div className="service-icon"><Icon size={20} /></div><h3>{title}</h3><p>{desc}</p><ArrowUpRight size={19} /></motion.div>)}</div>
      </section>

      <section className="toolkit-section"><div className="wrap toolkit-inner"><Reveal><div><span className="eyebrow">04 / MY TOOLKIT</span><h2>Інструменти<br /><em>для ідей.</em></h2></div></Reveal><Reveal delay={.1}><div className="toolkit-copy"><p>Технології — це матеріал. Головне — те, що ми з нього створюємо.</p><div className="stack-grid">{stack.map((item, i) => <motion.span key={item} initial={reducedMotion ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reducedMotion ? 0 : .55, delay: reducedMotion ? 0 : i * .07 }}>{item}</motion.span>)}</div></div></Reveal></div></section>

      <section className="contact-section" id="contact"><div className="wrap contact-inner"><Reveal><span className="eyebrow">05 / HAVE A GOOD ONE IN MIND?</span></Reveal><Reveal delay={.08}><h2>Створімо щось<br /><em>особливе.</em></h2></Reveal><Reveal delay={.16}><a className="contact-button" href="https://t.me/UlichIgor" target="_blank" rel="noopener noreferrer">Написати мені в Telegram <Send size={20} /><ArrowUpRight size={20} /></a></Reveal><Reveal delay={.22}><p>Відкритий до цікавих проєктів та співпраці.</p></Reveal><Reveal delay={.28}><div className="contact-orbit">LET&apos;S MAKE IT MATTER <Sparkles size={17} /></div></Reveal></div></section>

      <footer className="site-footer wrap"><Reveal><Link className="wordmark" href="/">IGOR ULYCH<span>®</span></Link></Reveal><Reveal delay={.08}><span>© 2026 · INDEPENDENT BY DESIGN</span></Reveal><Reveal delay={.14}><div><a href="mailto:ulichigor55@gmail.com">EMAIL <ArrowUpRight size={12} /></a><a href="https://github.com/UlichIgor" target="_blank" rel="noreferrer"><Github size={13} /> GITHUB</a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Instagram size={13} /> INSTAGRAM</a><a href="https://t.me/UlichIgor" target="_blank" rel="noreferrer"><Send size={13} /> TELEGRAM</a><a href="https://www.facebook.com/profile.php?id=61569802743578" target="_blank" rel="noreferrer"><Facebook size={13} /> FACEBOOK</a><a href="https://www.figma.com/" target="_blank" rel="noreferrer"><Figma size={13} /> FIGMA</a><a href="https://dribbble.com/" target="_blank" rel="noreferrer"><Dribbble size={13} /> DRIBBBLE</a></div></Reveal></footer>
    </main>
  );
}
