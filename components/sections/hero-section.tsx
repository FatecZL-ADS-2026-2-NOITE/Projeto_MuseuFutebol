"use client";

import Image from "next/image";
import { getAssetPath } from "@/lib/asset"
import { useT } from "@/lib/i18n"
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { heroImagens, salas } from "@/lib/museu-data";
import { Logo } from "@/components/logo";

// Faixa que corre na horizontal com o nome das salas
function Faixa({ itens, reverso = false, contorno = false }: { itens: string[]; reverso?: boolean; contorno?: boolean }) {
  const lista = [...itens, ...itens] // duas cópias: o loop fica sem emenda
  return (
    <div className="marquee overflow-hidden">
      <div className={`marquee-track ${reverso ? "marquee-reverse" : ""}`}>
        {lista.map((nome, i) => (
          <span
            key={i}
            className={`flex shrink-0 items-center font-display text-5xl md:text-7xl ${
              contorno ? "text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.4)]" : "text-white/20"
            }`}
          >
            {nome}
            <span className="mx-8 text-2xl text-[#f5c400] md:mx-12 md:text-3xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export function HeroSection() {
  const t = useT()
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0); // 0 = topo, 1 = "entrou" no museu

  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const trecho = window.innerHeight * 1.5; // quanto de rolagem dura a "entrada"
      setProgress(Math.max(0, Math.min(1, -rect.top / trecho)));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // ENTRAR: a foto se aproxima da porta (zoom) e a tela escurece até o degradê do site
  const zoom = 1 + progress * 1.8;
  const cardScale = 1 + progress * 0.35;
  const escuro = Math.max(0, Math.min(1, (progress - 0.3) / 0.65));
  const blurPx = 8 + progress * 8;

  return (
    <>
      <section ref={sectionRef} className="relative">
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          {/* Foto com zoom ao rolar (a animação de entrada fica na própria imagem) */}
          <div className="absolute inset-0 will-change-transform" style={{ transform: `scale(${zoom})`, transformOrigin: "50% 62%" }}>
            <Image
              src={getAssetPath(heroImagens.principal.src)}
              alt={heroImagens.principal.alt}
              fill
              sizes="100vw"
              className="animate-hero-zoom object-cover"
              style={{ objectPosition: "50% 40%" }}
              priority
            />
          </div>

          {/* Fundo desfocado + camadas escuras */}
          <div
            className="absolute inset-0 bg-black/25"
            style={{ backdropFilter: `blur(${blurPx}px)`, WebkitBackdropFilter: `blur(${blurPx}px)` }}
            aria-hidden
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/60" aria-hidden />

          {/* Logo no card de vidro (glass). Fica entre a foto e a escuridão, então "entra" junto */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white"
            style={{ transform: `scale(${cardScale})` }}
          >
            <h1 className="sr-only">Museu do Futebol</h1>
            <div className="animate-reveal-up flex flex-col items-center rounded-[2rem] border border-white/30 bg-white/[0.08] px-7 py-8 opacity-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),inset_0_-1px_0_rgba(255,255,255,0.08),0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl backdrop-saturate-150 md:rounded-[2.5rem] md:px-16 md:py-12">
              <Logo className="w-[58vw] max-w-[620px] md:w-[38vw]" />
              <div className="my-5 h-px w-16 bg-white/40 md:my-7" />
              <p className="text-[0.65rem] uppercase tracking-[0.3em] text-white/85 md:text-sm">
                {t("hero.local")}
              </p>
            </div>
          </div>

          {/* Escuridão do degradê do site: ao final, a tela fica igual ao fundo do site (sem emenda) */}
          <div className="site-sheet absolute inset-0" style={{ opacity: escuro }} aria-hidden />

          <div className="absolute inset-x-0 bottom-6 flex justify-center text-white/80" style={{ opacity: 1 - Math.min(1, progress * 4) }} aria-hidden>
            <ChevronDown className="animate-bounce" size={28} />
          </div>
        </div>

        {/* Espaço de rolagem da "entrada" */}
        <div className="h-[150svh]" />
      </section>

      {/* Frase de apoio + faixa com as salas do museu: aparece já "dentro" */}
      <div className="flex min-h-[90svh] flex-col items-center justify-center gap-20 overflow-hidden py-24 md:gap-28">
        <motion.p
          className="mx-auto max-w-2xl px-6 text-center text-2xl leading-relaxed text-muted-foreground md:text-3xl lg:text-[2.5rem] lg:leading-snug"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
        >
          {t("hero.t1")}
          <br />
          {t("hero.t2")}
        </motion.p>

        <motion.div
          className="w-full space-y-4 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] md:space-y-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.2, delay: 0.3 }}
          aria-hidden
        >
          <p className="mb-6 text-center text-xs uppercase tracking-[0.3em] text-white/40">15 salas para viver o futebol</p>
          <Faixa itens={salas.slice(0, 8)} contorno />
          <Faixa itens={salas.slice(8)} reverso />
        </motion.div>
      </div>
    </>
  );
}
