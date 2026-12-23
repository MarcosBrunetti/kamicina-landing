"use client";

import Image from "next/image";
import { ArrowRight, Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { usePreview } from "../PreviewProvider";

export function Header() {
  const { open } = usePreview();
  const [menu, setMenu] = useState(false);

  return (
    <header className="topbar">
      <button
        className="menu-toggle"
        onClick={() => setMenu(!menu)}
        aria-expanded={menu}
        aria-controls="primary-nav"
        aria-label={menu ? "Fechar menu" : "Abrir menu"}
      >
        {menu ? <X /> : <Menu />}
      </button>
      <a className="neutral-mark" href="#inicio" aria-label="Kamicina, início">
        KAMICINA
      </a>
      <nav
        id="primary-nav"
        className={menu ? "main-nav open" : "main-nav"}
        aria-label="Navegação principal"
      >
        <a href="#cuidados" onClick={() => setMenu(false)}>Cuidados</a>
        <a href="#sinais" onClick={() => setMenu(false)}>Sinais</a>
        <a href="#conversa" onClick={() => setMenu(false)}>Como começar</a>
        <a href="#duvidas" onClick={() => setMenu(false)}>Dúvidas</a>
      </nav>
      <div className="header-actions">
        <button className="header-preview" onClick={open}>
          <Search size={16} />
          <span>Mensagem</span>
        </button>
        <span className="header-line" aria-hidden="true" />
      </div>
    </header>
  );
}

export function Promo() {
  return <div className="promo" data-reveal>Kamicina · manutenção automotiva</div>;
}

export function Hero() {
  const { open } = usePreview();

  return (
    <section className="hero" id="inicio">
      <Image
        src="/images/pexels/inspection.jpg"
        alt="Mecânico inspecionando um carro em uma oficina"
        fill
        priority
        quality={85}
        sizes="100vw"
        className="hero-image"
      />
      <div className="hero-overlay" />
      <div className="hero-copy">
        <p className="eyebrow light">KAMICINA · MANUTENÇÃO AUTOMOTIVA</p>
        <h1>O que seu carro<br /><i>está pedindo?</i></h1>
        <p>Encontre o assunto certo e prepare uma mensagem clara.</p>
        <button className="hero-cta" onClick={open}>
          Preparar mensagem <ArrowRight size={17} />
        </button>
      </div>
    </section>
  );
}
