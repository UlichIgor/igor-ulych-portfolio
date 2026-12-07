import Link from "next/link";
import { ArrowUpRight, Github, Instagram, Mail } from "lucide-react";
import InnerPageShell from "@/components/InnerPageShell";

export default function ContactPage() {
  return (
    <InnerPageShell>
      <section className="inner-contact wrap">
        <span className="eyebrow">04 / LET&apos;S MAKE IT MATTER</span>
        <h1>Створімо<br/>щось <em>особливе.</em></h1>
        <p>Маєте ідею або цікавий проєкт? Напишіть мені — обговоримо, як перетворити задум на цифровий досвід.</p>
        <a className="contact-button" href="mailto:ulichigor55@gmail.com">Написати на email <Mail size={18}/><ArrowUpRight size={18}/></a>
        <div className="contact-socials"><Link href="https://github.com/UlichIgor"><Github size={17}/> GitHub <ArrowUpRight size={14}/></Link><Link href="https://www.instagram.com/"><Instagram size={17}/> Instagram <ArrowUpRight size={14}/></Link></div>
        <span className="contact-email">ulichigor55@gmail.com</span>
      </section>
    </InnerPageShell>
  );
}
