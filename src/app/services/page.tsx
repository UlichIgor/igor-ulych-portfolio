import { ArrowUpRight, Code2, Layers3, Palette, WandSparkles } from "lucide-react";
import InnerPageShell from "@/components/InnerPageShell";

const services = [
  { n: "01", title: "Digital design", text: "Візуальна концепція, UI/UX, артдирекшн та дизайн-системи.", icon: Palette },
  { n: "02", title: "Web development", text: "Адаптивні вебсайти й цифрові продукти з фокусом на швидкість, доступність і якість коду.", icon: Code2 },
  { n: "03", title: "Creative development", text: "Анімація, мікровзаємодії та нестандартні візуальні рішення, що додають інтерфейсу характеру.", icon: WandSparkles },
  { n: "04", title: "Digital experiences", text: "Цілісний онлайн-досвід — від структури та концепції до реалізації й запуску.", icon: Layers3 },
];

export default function ServicesPage() {
  return (
    <InnerPageShell>
      <section className="inner-hero wrap">
        <span className="eyebrow">03 / WHAT I DO</span>
        <h1>Ідеї, що<br/><em>працюють.</em></h1>
        <p>Допомагаю перетворювати бізнес-завдання на зрозумілі, виразні та функціональні цифрові рішення.</p>
      </section>
      <section className="inner-services wrap">
        {services.map(({ n, title, text, icon: Icon }) => <article className="inner-service-row" key={n}><span>{n}</span><Icon size={24}/><div><h2>{title}</h2><p>{text}</p></div><ArrowUpRight size={20}/></article>)}
      </section>
    </InnerPageShell>
  );
}
