import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, Layers3 } from "lucide-react";
import InnerPageShell from "./InnerPageShell";

type CaseStudyProps = {
  number: string;
  name: string;
  category: string;
  intro: string;
  challenge: string;
  approach: string[];
  outcome: string;
  accent: string;
  next: { href: string; name: string };
};

export default function CaseStudy({ number, name, category, intro, challenge, approach, outcome, accent, next }: CaseStudyProps) {
  return (
    <InnerPageShell>
      <article className="case-study wrap">
        <Link href="/projects" className="back-link"><ArrowLeft size={15}/> Усі проєкти</Link>
        <div className={`case-cover ${accent}`}>
          <span className="case-cover-label">SELECTED WORK / {number}</span>
          <div className="case-cover-mark">{name}</div>
          <span className="case-cover-category">{category}</span>
          <span className="case-cover-symbol"><Layers3 size={34}/></span>
        </div>
        <div className="case-heading">
          <div><span className="eyebrow">CASE STUDY / {number}</span><h1>{name}<i>.</i></h1></div>
          <p>{intro}</p>
        </div>
        <div className="case-facts">
          <div><span>НАПРЯМ</span><strong>{category}</strong></div>
          <div><span>РОЛЬ</span><strong>Design & Development</strong></div>
          <div><span>РІК</span><strong>2026</strong></div>
        </div>
        <section className="case-content-grid">
          <div><span className="eyebrow">01 / THE CHALLENGE</span><h2>Завдання<br/><em>проєкту.</em></h2></div>
          <p>{challenge}</p>
        </section>
        <section className="case-approach">
          <span className="eyebrow">02 / THE APPROACH</span>
          <h2>Як це<br/><em>працює.</em></h2>
          <ul>{approach.map((item) => <li key={item}><Check size={17}/>{item}</li>)}</ul>
        </section>
        <section className="case-outcome">
          <span className="eyebrow">03 / THE RESULT</span>
          <h2>Результат —<br/><em>цілісний досвід.</em></h2>
          <p>{outcome}</p>
        </section>
        <Link className="case-next" href={next.href}><span>НАСТУПНИЙ ПРОЄКТ</span><strong>{next.name}<ArrowUpRight size={22}/></strong></Link>
      </article>
    </InnerPageShell>
  );
}
