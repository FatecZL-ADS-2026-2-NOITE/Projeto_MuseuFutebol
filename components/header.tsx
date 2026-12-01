"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { museu } from "@/lib/museu-data";
import { useT } from "@/lib/i18n";
import { SeletorIdioma } from "@/components/seletor-idioma";

export function Header() {
  const t = useT();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-6xl transition-all duration-300 ${isScrolled ? "bg-background/80 backdrop-blur-md rounded-full" : "bg-transparent"}`}
      style={{
        boxShadow: isScrolled ? "rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 3px 3px -1.5px, rgba(42, 51, 70, 0.04) 0px 6px 6px -3px, rgba(14, 63, 126, 0.04) 0px 12px 12px -6px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px" : "none"
      }}
    >
      <div className="flex items-center justify-between transition-all duration-300 px-2 pl-5 py-2">
        {/* Logo */}
        <Link href="/" aria-label="Museu do Futebol, ir para o topo" className={`transition-colors duration-300 ${isScrolled ? "text-foreground" : "text-white"}`}>
          <Logo className="h-7 w-auto md:h-8" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 xl:flex">
          <Link
            href="/#sobre"
            className={`text-sm transition-colors ${isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/70 hover:text-white"}`}
          >
            {t("nav.sobre")}
          </Link>
          <Link
            href="/#experiencias"
            className={`text-sm transition-colors ${isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/70 hover:text-white"}`}
          >
            {t("nav.experiencias")}
          </Link>
          <Link
            href="/#selecao"
            className={`text-sm transition-colors ${isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/70 hover:text-white"}`}
          >
            {t("nav.selecao")}
          </Link>
          <Link
            href="/#times"
            className={`text-sm transition-colors ${isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/70 hover:text-white"}`}
          >
            {t("nav.times")}
          </Link>
          <Link
            href="/#galeria"
            className={`text-sm transition-colors ${isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/70 hover:text-white"}`}
          >
            {t("nav.galeria")}
          </Link>
          <Link
            href="/#calendario"
            className={`text-sm transition-colors ${isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/70 hover:text-white"}`}
          >
            {t("nav.calendario")}
          </Link>
          <Link
            href="/#visite"
            className={`text-sm transition-colors ${isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/70 hover:text-white"}`}
          >
            {t("nav.visite")}
          </Link>
          <Link
            href="/projeto"
            className="text-sm font-medium text-[#f5c400] transition-opacity hover:opacity-80"
          >
            {t("nav.projeto")}
          </Link>
        </nav>

        {/* CTA */}
        <div className="hidden items-center gap-4 xl:flex">
          <SeletorIdioma claro={isScrolled} />
          <Link
            href={museu.ingressos} target="_blank" rel="noreferrer"
            className={`px-4 py-2 text-sm font-medium transition-all rounded-full ${isScrolled ? "bg-foreground text-background hover:opacity-80" : "bg-white text-black hover:bg-white/90"}`}
          >
            {t("nav.ingressos")}
          </Link>
        </div>

        {/* Idioma no celular */}
        <div className="ml-auto mr-3 xl:hidden"><SeletorIdioma claro={isScrolled} /></div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`transition-colors xl:hidden ${isScrolled ? "text-foreground" : "text-white"}`}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t border-border bg-background px-6 py-8 xl:hidden rounded-b-2xl">
          <nav className="flex flex-col gap-6">
            <Link
              href="/#sobre"
              className="text-lg text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              {t("nav.sobre")}
            </Link>
            <Link
              href="/#experiencias"
              className="text-lg text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              {t("nav.experiencias")}
            </Link>
            <Link
              href="/#selecao"
              className="text-lg text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              {t("nav.selecao")}
            </Link>
            <Link
              href="/#times"
              className="text-lg text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              {t("nav.times")}
            </Link>
            <Link
              href="/#galeria"
              className="text-lg text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              {t("nav.galeria")}
            </Link>
            <Link
              href="/#calendario"
              className="text-lg text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              {t("nav.calendario")}
            </Link>
            <Link
              href="/#visite"
              className="text-lg text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              {t("nav.visite")}
            </Link>
            <Link
              href="/projeto"
              className="text-lg text-[#f5c400]"
              onClick={() => setIsMenuOpen(false)}
            >
              {t("nav.projeto")}
            </Link>
            <Link
              href={museu.ingressos} target="_blank" rel="noreferrer"
              className="mt-4 bg-foreground px-5 py-3 text-center text-sm font-medium text-background rounded-full"
              onClick={() => setIsMenuOpen(false)}
            >
              {t("nav.ingressos")}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
