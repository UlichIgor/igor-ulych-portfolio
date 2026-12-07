import Image from "next/image";
import { ArrowUpRight, Asterisk } from "lucide-react";
import InnerPageShell from "@/components/InnerPageShell";
import profilePhoto from "./33d4ff52-b734-41c8-b10c-50bd9a19505f.png";

export default function AboutPage() {
  return (
    <InnerPageShell>
      <section className="inner-hero wrap">
        <span className="eyebrow">02 / THE PERSON BEHIND THE PIXELS</span>
        <h1>Дизайн —<br/>це <em>відчуття.</em></h1>
        <p>Я Ігор — незалежний digital-дизайнер і розробник. Поєдную візуальне мислення з інженерним підходом, щоб створювати цілісні цифрові продукти.</p>
      </section>
      <section className="inner-text-section wrap">
        <figure className="about-photo-frame">
          <Image
            src={profilePhoto}
            alt="Ігор Улич — digital-дизайнер і розробник"
            priority
            sizes="(max-width: 760px) 100vw, 40vw"
          />
          <span className="about-photo-index">IGOR ULYCH® / 2026</span>
          <figcaption><span>THE PERSON</span><Asterisk size={22} /></figcaption>
        </figure>
        <div>
          <span className="eyebrow">A LITTLE ABOUT ME</span>
          <h2>Мислю візуально.<br/><em>Створюю системно.</em></h2>
          <p>Мені цікаво знаходити нестандартні рішення, працювати з формою, типографікою, рухом і технологіями. Люблю, коли кожна деталь має сенс, а результат не лише добре виглядає, а й допомагає користувачу досягти своєї мети.</p>
          <p>У роботі ціную ясну комунікацію, послідовність і увагу до деталей — від першого начерку до готового інтерфейсу.</p>
          <a className="text-link" href="mailto:ulichigor55@gmail.com">Зв’язатися зі мною <ArrowUpRight size={16}/></a>
        </div>
      </section>
    </InnerPageShell>
  );
}
