import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Facebook, Github, Instagram, Send } from "lucide-react";
import type { ReactNode } from "react";

export default function InnerPageShell({ children }: { children: ReactNode }) {
  return (
    <main className="inner-page">
      <div className="noise" aria-hidden="true" />
      <header className="inner-header wrap">
        <Link className="wordmark" href="/">IGOR ULYCH<span>®</span></Link>
        <nav aria-label="Головна навігація">
          <Link href="/projects">Проєкти</Link>
          <Link href="/about">Про мене</Link>
          <Link href="/services">Послуги</Link>
          <Link href="/contact">Контакт</Link>
        </nav>
        <Link className="inner-back" href="/"><ArrowLeft size={15}/> На головну</Link>
      </header>
      {children}
      <footer className="inner-footer wrap">
        <Link className="wordmark" href="/">IGOR ULYCH<span>®</span></Link>
        <span>© 2026 · INDEPENDENT BY DESIGN</span>
        <div>
          <a href="mailto:ulichigor55@gmail.com">EMAIL <ArrowUpRight size={12}/></a>
          <a href="https://github.com/UlichIgor" target="_blank" rel="noreferrer"><Github size={13}/> GITHUB</a>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Instagram size={13}/> INSTAGRAM</a>
          <a href="https://t.me/UlichIgor" target="_blank" rel="noreferrer"><Send size={13}/> TELEGRAM</a>
          <a href="https://www.facebook.com/profile.php?id=61569802743578" target="_blank" rel="noreferrer"><Facebook size={13}/> FACEBOOK</a>
        </div>
      </footer>
    </main>
  );
}
