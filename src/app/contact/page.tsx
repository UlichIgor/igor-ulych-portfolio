import Link from "next/link";
import { ArrowUpRight, Facebook, Github, Instagram, Mail, Send } from "lucide-react";
import InnerPageShell from "@/components/InnerPageShell";

export default function ContactPage() {
  return (
    <InnerPageShell>
      <section className="inner-contact wrap">
        <span className="eyebrow">04 / LET&apos;S MAKE IT MATTER</span>
        <h1>Створімо<br/>щось <em>особливе.</em></h1>
        <p>Маєте ідею або цікавий проєкт? Напишіть мені — обговоримо, як перетворити задум на цифровий досвід.</p>
        <a className="contact-button" href="https://t.me/UlichIgor" target="_blank" rel="noopener noreferrer">Написати мені в Telegram <Send size={18}/><ArrowUpRight size={18}/></a>
        <div className="contact-socials"><Link href="https://github.com/UlichIgor"><Github size={17}/> GitHub <ArrowUpRight size={14}/></Link><a href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Instagram size={17}/> Instagram <ArrowUpRight size={14}/></a><a href="https://t.me/UlichIgor" target="_blank" rel="noreferrer"><Send size={17}/> Telegram <ArrowUpRight size={14}/></a><a href="https://www.facebook.com/profile.php?id=61569802743578" target="_blank" rel="noreferrer"><Facebook size={17}/> Facebook <ArrowUpRight size={14}/></a></div>
        <span className="contact-email">ulichigor55@gmail.com</span>
      </section>
    </InnerPageShell>
  );
}
