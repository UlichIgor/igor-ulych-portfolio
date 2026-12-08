import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, ExternalLink, Layers3 } from "lucide-react";
import InnerPageShell from "./InnerPageShell";

type GalleryItem = { src: string; alt: string; caption: string };
type CaseStudyProps = {
  number: string; name: string; category: string; intro: string; challenge: string;
  approach: string[]; outcome: string; accent: string; coverImage: string; coverAlt: string;
  gallery: GalleryItem[]; atmosphereImage?: string; atmosphereAlt?: string; atmosphereCaption?: string; liveUrl: string; repoUrl: string; next: { href: string; name: string };
};

export default function CaseStudy({ number, name, category, intro, challenge, approach, outcome, accent, coverImage, coverAlt, gallery, atmosphereImage, atmosphereAlt, atmosphereCaption, liveUrl, repoUrl, next }: CaseStudyProps) {
  return (
    <InnerPageShell>
      <article className="case-study wrap">
        <Link href="/projects" className="back-link"><ArrowLeft size={15}/> Усі проєкти</Link>
        <div className={`case-cover ${accent} case-cover-photo`}>
          <Image src={coverImage} alt={coverAlt} fill priority unoptimized sizes="(max-width: 900px) 100vw, 1240px" />
          <div className="case-cover-shade" />
          <span className="case-cover-label">SELECTED WORK / {number}</span>
          <div className="case-cover-mark">{name}</div>
          <span className="case-cover-category">{category}</span>
          <span className="case-cover-symbol"><Layers3 size={34}/></span>
        </div>
        <div className="case-heading"><div><span className="eyebrow">CASE STUDY / {number}</span><h1>{name}<i>.</i></h1></div><p>{intro}</p></div>
        <div className="case-facts"><div><span>НАПРЯМ</span><strong>{category}</strong></div><div><span>РОЛЬ</span><strong>Design & Development</strong></div><div><span>РІК</span><strong>2026</strong></div></div>
        <div className="case-external-links"><a href={liveUrl} target="_blank" rel="noreferrer">Відкрити проєкт <ExternalLink size={15}/></a><a href={repoUrl} target="_blank" rel="noreferrer">GitHub <ExternalLink size={15}/></a></div>
        <section className="case-content-grid"><div><span className="eyebrow">01 / THE CHALLENGE</span><h2>Завдання<br/><em>проєкту.</em></h2></div><p>{challenge}</p></section>
        <section className="case-approach"><span className="eyebrow">02 / THE APPROACH</span><h2>Як це<br/><em>працює.</em></h2><ul>{approach.map((item) => <li key={item}><Check size={17}/>{item}</li>)}</ul></section>
        {atmosphereImage && <section className="case-atmosphere" style={{ backgroundImage: `linear-gradient(90deg, rgba(8,10,8,.76), rgba(8,10,8,.18)), url("${atmosphereImage}")` }} role="img" aria-label={atmosphereAlt || atmosphereCaption || name}><div className="case-atmosphere-copy"><span className="eyebrow">BRAND ATMOSPHERE</span><h2>Атмосфера<br/><em>та стиль бренду.</em></h2><p>{atmosphereCaption}</p></div></section>}\n        <section className="case-gallery"><div className="case-gallery-heading"><span className="eyebrow">VISUAL / DETAILS</span><h2>У деталях<span>.</span></h2></div><div className="case-gallery-grid">{gallery.map((item) => <figure key={item.src}><div className="case-gallery-image"><Image src={item.src} alt={item.alt} fill unoptimized sizes="(max-width: 700px) 100vw, 50vw" /></div><figcaption>{item.caption}</figcaption></figure>)}</div></section>
        <section className="case-outcome"><span className="eyebrow">03 / THE RESULT</span><h2>Результат —<br/><em>цілісний досвід.</em></h2><p>{outcome}</p></section>
        <Link className="case-next" href={next.href}><span>НАСТУПНИЙ ПРОЄКТ</span><strong>{next.name}<ArrowUpRight size={22}/></strong></Link>
      </article>
    </InnerPageShell>
  );
}
