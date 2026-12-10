import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import InnerPageShell from "@/components/InnerPageShell";

const projects = [
  { number: "01", name: "Feast Sushi", liveUrl: "https://ulichigor.github.io/delivery/#/", type: "E-commerce experience", description: "Цифровий сервіс доставки японської кухні з каталогом, кошиком і вдосконаленим мобільним оформленням замовлення.", href: "/projects/feast-sushi", tone: "sushi", mark: "FEAST", image: "https://raw.githubusercontent.com/UlichIgor/delivery/main/public/images/poster1.webp", alt: "Фірмовий візуал Feast Sushi" },
  { number: "02", name: "BARBERIA · YARO", liveUrl: "https://ulichigor.github.io/BARBERIA/", type: "Brand & booking", description: "Преміальна цифрова присутність барбершопу з портфоліо робіт, послугами та онлайн-записом.", href: "/projects/barberia-yaro", tone: "barber", mark: "YARO", image: "https://raw.githubusercontent.com/UlichIgor/BARBERIA/main/public/images/barber-hero.jpg", alt: "Головний візуал BARBERIA YARO" },
  { number: "03", name: "Kitchen Shop", liveUrl: "https://ulichigor.github.io/kitchen-shop/#/", type: "E-commerce platform", description: "Адаптивний інтернет-магазин із преміальною презентацією Smart Home, каталогом товарів і розумним освітленням.", href: "/projects/kitchen-shop", tone: "kitchen", mark: "KITCHEN", image: "https://raw.githubusercontent.com/UlichIgor/kitchen-shop/main/public/img/hero-bg.webp", alt: "Візуал магазину Kitchen Shop" },
];

export default function ProjectsPage() {
  return (
    <InnerPageShell>
      <section className="inner-hero wrap"><span className="eyebrow">01 / SELECTED WORK · 2026</span><h1>Вибрані<br/><em>проєкти.</em></h1><p>Реальні цифрові продукти, у яких дизайн, технології та досвід користувача працюють як одне ціле.</p></section>
      <section className="inner-projects wrap">
        {projects.map((project) => (
          <article className="inner-project-card" key={project.number}>
            <Link href={project.href} aria-label={`Переглянути кейс ${project.name}`}>
            <div className={`inner-project-visual ${project.tone} inner-project-photo`}>
              <Image src={project.image} alt={project.alt} fill unoptimized sizes="(max-width: 900px) 100vw, 50vw" />
              <div className="inner-project-photo-shade" />
              <span className="inner-project-number">PROJECT / {project.number}</span><strong>{project.mark}</strong><span className="inner-project-view">VIEW CASE STUDY <ArrowUpRight size={18}/></span>
            </div>
            <div className="inner-project-meta"><span>{project.type}</span><span>2026</span></div>
            <div className="inner-project-title"><h2>{project.name}</h2><p>{project.description}</p><ArrowUpRight size={22}/></div>
            </Link>
            <a className="inner-project-live-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Відкрити живий сайт ${project.name} у новій вкладці`}>
              ВІДКРИТИ ЖИВИЙ САЙТ <ArrowUpRight size={15}/>
            </a>
          </article>
        ))}
      </section>
    </InnerPageShell>
  );
}
