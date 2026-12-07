import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import InnerPageShell from "@/components/InnerPageShell";

const projects = [
  { number: "01", name: "Feast Sushi", type: "E-commerce experience", description: "Цифровий простір для бренду доставки японської кухні: апетитна подача, зрозумілий каталог і зручний шлях до замовлення.", href: "/projects/feast-sushi", tone: "sushi", mark: "FEAST", symbol: "鮨" },
  { number: "02", name: "BARBERIA · YARO", type: "Brand & booking", description: "Преміальна цифрова присутність барбершопу з фокусом на характер бренду, послуги та онлайн-запис.", href: "/projects/barberia-yaro", tone: "barber", mark: "YARO", symbol: "Y." },
  { number: "03", name: "Kitchen Shop", type: "E-commerce platform", description: "Інтернет-магазин із продуманою структурою каталогу, картками товарів та акцентом на сучасний розумний дім.", href: "/projects/kitchen-shop", tone: "kitchen", mark: "KITCHEN", symbol: "K." },
];

export default function ProjectsPage() {
  return (
    <InnerPageShell>
      <section className="inner-hero wrap">
        <span className="eyebrow">01 / SELECTED WORK · 2026</span>
        <h1>Вибрані<br/><em>проєкти.</em></h1>
        <p>Цифрові продукти, у яких дизайн, технології та досвід користувача працюють як одне ціле.</p>
      </section>
      <section className="inner-projects wrap">
        {projects.map((project) => (
          <Link className="inner-project-card" href={project.href} key={project.number}>
            <div className={`inner-project-visual ${project.tone}`}>
              <span className="inner-project-number">PROJECT / {project.number}</span>
              <span className="inner-project-symbol">{project.symbol}</span>
              <strong>{project.mark}</strong>
              <span className="inner-project-view">VIEW CASE STUDY <ArrowUpRight size={18}/></span>
            </div>
            <div className="inner-project-meta"><span>{project.type}</span><span>2026</span></div>
            <div className="inner-project-title"><h2>{project.name}</h2><p>{project.description}</p><ArrowUpRight size={22}/></div>
          </Link>
        ))}
      </section>
    </InnerPageShell>
  );
}
