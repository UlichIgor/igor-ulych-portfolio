import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Asterisk, MoveUpRight } from "lucide-react";

const projects = [
  { number: "01", type: "E-COMMERCE / DIGITAL EXPERIENCE", name: "Feast Sushi", detail: "A digital home for a modern food brand.", year: "2026", color: "sushi" },
  { number: "02", type: "BRAND / BOOKING PLATFORM", name: "BARBERIA · YARO", detail: "A refined booking experience for a barbershop.", year: "2026", color: "barber" },
  { number: "03", type: "E-COMMERCE / WEB DEVELOPMENT", name: "Kitchen Shop", detail: "Product storytelling meets useful commerce.", year: "2026", color: "kitchen" },
];

const services = [
  ["01", "Digital design", "Visual identity, art direction, UI/UX"],
  ["02", "Web development", "Fast, responsive and accessible websites"],
  ["03", "Creative development", "Motion, interaction and immersive details"],
  ["04", "Full-stack solutions", "Dashboards, APIs and database-powered apps"],
];

export default function Home() {
  return (
    <main>
      <div className="noise" aria-hidden="true" />
      <header className="site-header wrap">
        <Link className="wordmark" href="/" aria-label="IGOR ULYCH home">IGOR ULYCH<span>®</span></Link>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#work">Проєкти</a><a href="#about">Про мене</a><a href="#services">Послуги</a>
        </nav>
        <a className="header-cta" href="#contact">Обговорити проєкт <ArrowUpRight size={15} /></a>
      </header>

      <section className="hero wrap">
        <div className="hero-kicker"><span className="status-dot" /> INDEPENDENT CREATIVE DEVELOPER <span className="kicker-year">UKRAINE · 2026</span></div>
        <h1>Ідеї, що<br /><span className="outline">мають</span> <span className="lime">характер.</span></h1>
        <div className="hero-bottom">
          <p className="hero-description">Створюю цифрові продукти на перетині <strong>дизайну, технологій та емоцій.</strong> Від першого ескізу до останнього рядка коду.</p>
          <a href="#work" className="round-link" aria-label="Переглянути проєкти"><ArrowDownRight size={25} /></a>
          <div className="hero-side-note">DESIGN WITH CHARACTER<br />CODE WITH PURPOSE<span>✳</span></div>
        </div>
        <div className="hero-art" aria-label="Абстрактна композиція з тривимірними геометричними формами">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-disc"><span>U</span></div>
          <div className="art-cross">✳</div><div className="art-index">CREATIVE<br />DEPT. / 001</div>
          <div className="art-caption">DIGITAL WORLDS<br />BUILT WITH INTENTION</div>
        </div>
        <div className="hero-foot"><span>SCROLL TO EXPLORE</span><span>AVAILABLE FOR SELECT PROJECTS <i /></span></div>
      </section>

      <section className="work-section section wrap" id="work">
        <div className="section-top"><span className="eyebrow">01 / SELECTED WORK</span><span className="section-note">A FEW THINGS MADE WITH PURPOSE</span></div>
        <div className="section-heading"><h2>Вибрані<br /><em>проєкти.</em></h2><p>Кожен проєкт — окрема історія. Різні завдання, спільний підхід: увага до деталей і безкомпромісна якість.</p></div>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className={`project-visual ${project.color}`}>
                <span className="project-visual-label">{project.type}</span>
                <span className="project-visual-mark">{project.number === "01" ? "味" : project.number === "02" ? "Y." : "K."}</span>
                <span className="project-visual-bottom">DIGITAL EXPERIENCE <ArrowUpRight size={18} /></span>
              </div>
              <div className="project-meta"><span>{project.number} / {project.type}</span><span>{project.year}</span></div>
              <div className="project-title"><h3>{project.name}</h3><p>{project.detail}</p><span className="project-arrow"><MoveUpRight size={21} /></span></div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section section" id="about">
        <div className="wrap about-grid">
          <div><span className="eyebrow">02 / THE PERSON BEHIND THE PIXELS</span><h2>Дизайн — це<br />не декор.<br /><em>Це відчуття.</em></h2></div>
          <div className="about-copy"><Asterisk className="about-star" size={38} /><p className="about-lead">Я Ігор — незалежний digital-дизайнер і розробник. Поєдную візуальне мислення з інженерним підходом, щоб створювати не просто красиві сайти, а цілісні цифрові продукти.</p><p>Мені цікаво знаходити нестандартні рішення, працювати з формою, типографікою, рухом і технологіями. Люблю, коли кожна деталь має сенс, а результат працює не лише на екрані, а й для бізнесу.</p><a className="text-link" href="#contact">Познайомимось ближче <ArrowUpRight size={16} /></a></div>
        </div>
      </section>

      <section className="services-section section wrap" id="services">
        <div className="section-top"><span className="eyebrow">03 / WHAT I DO</span><span className="section-note">FROM CONCEPT TO REALITY</span></div>
        <div className="section-heading"><h2>Можу бути<br /><em>корисним.</em></h2><p>Залучаю потрібні інструменти та технології під конкретну задачу — без зайвої складності.</p></div>
        <div className="service-list">{services.map(([n, title, desc]) => <div className="service-row" key={n}><span>{n}</span><h3>{title}</h3><p>{desc}</p><ArrowUpRight size={19} /></div>)}</div>
      </section>

      <section className="contact-section" id="contact"><div className="wrap contact-inner"><span className="eyebrow">04 / HAVE A GOOD ONE IN MIND?</span><h2>Створімо щось<br /><em>особливе.</em></h2><a className="contact-button" href="mailto:ulichigor55@gmail.com">Написати мені <ArrowUpRight size={20} /></a><p>Відкритий до цікавих проєктів та співпраці.</p></div></section>

      <footer className="site-footer wrap"><Link className="wordmark" href="/">IGOR ULYCH<span>®</span></Link><span>© 2026 · INDEPENDENT BY DESIGN</span><div><a href="mailto:ulichigor55@gmail.com">EMAIL</a><a href="https://github.com/UlichIgor" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={12} /></a></div></footer>
    </main>
  );
}
