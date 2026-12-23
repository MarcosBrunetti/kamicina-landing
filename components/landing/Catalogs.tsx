"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { care, signals } from "../../lib/landing-content";
import { usePreview } from "../PreviewProvider";

export function CareCatalog() {
  const { choose } = usePreview();
  const [active, setActive] = useState(0);
  const item = care[active];
  const change = (step: number) => {
    setActive((current) => (current + step + care.length) % care.length);
  };

  return (
    <section className="catalog" id="cuidados" aria-labelledby="care-title">
      <div className="catalog-head" data-reveal>
        <div>
          <p className="eyebrow">CUIDADOS AUTOMOTIVOS</p>
          <h2 id="care-title">Cuidados que<br /><i>fazem diferença.</i></h2>
        </div>
        <p className="catalog-intro">
          Escolha um cuidado e veja o que observar antes de procurar a oficina.
        </p>
      </div>
      <div className="catalog-tabs" role="tablist" aria-label="Cuidados automotivos">
        {care.map((entry, index) => (
          <button
            key={entry.title}
            role="tab"
            aria-selected={index === active}
            className={index === active ? "active" : ""}
            onClick={() => setActive(index)}
          >
            {entry.title}
          </button>
        ))}
      </div>
      <div key={item.title} className="catalog-display">
        <div className="catalog-image">
          <Image
            src={item.image}
            alt={`Imagem relacionada a ${item.title}`}
            fill
            quality={85}
            sizes="(max-width: 800px) 90vw, 52vw"
          />
        </div>
        <div className="catalog-copy">
          <span className="catalog-count">0{active + 1} / 0{care.length}</span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <button
            className="link-button"
            onClick={() => choose({ kind: item.kind, label: item.title })}
          >
            Levar este assunto <ArrowRight size={16} />
          </button>
          <div className="catalog-controls">
            <button onClick={() => change(-1)} aria-label="Cuidado anterior">
              <ArrowLeft size={17} />
            </button>
            <button onClick={() => change(1)} aria-label="Próximo cuidado">
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SignalCatalog() {
  const { choose } = usePreview();
  const [active, setActive] = useState(0);
  const item = signals[active];
  const move = (step: number) => {
    setActive((current) => (current + step + signals.length) % signals.length);
  };

  return (
    <section className="signal-catalog" id="sinais" aria-labelledby="signals-title">
      <div className="signal-title" data-reveal>
        <p className="eyebrow light">SITUAÇÕES RECONHECÍVEIS</p>
        <h2 id="signals-title">Sinais que você<br /><i>pode reconhecer.</i></h2>
      </div>
      <div key={item.title} className="signal-display">
        <div className="signal-image">
          <Image
            className={item.title === "Luz no painel" ? "dashboard-photo" : ""}
            src={item.image}
            alt={`Detalhe automotivo relacionado a ${item.title}`}
            fill
            quality={85}
            sizes="(max-width: 800px) 90vw, 40vw"
          />
        </div>
        <div className="signal-copy">
          <span>0{active + 1} / 0{signals.length}</span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <button
            className="link-button"
            onClick={() => choose({ kind: "sintoma", label: item.title })}
          >
            Preparar prévia <ArrowRight size={16} />
          </button>
          <div className="catalog-controls">
            <button onClick={() => move(-1)} aria-label="Sinal anterior">
              <ArrowLeft size={17} />
            </button>
            <button onClick={() => move(1)} aria-label="Próximo sinal">
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>
      <div className="signal-dots" role="tablist" aria-label="Sinais">
        {signals.map((entry, index) => (
          <button
            role="tab"
            key={entry.title}
            aria-label={entry.title}
            aria-selected={index === active}
            className={index === active ? "active" : ""}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </section>
  );
}
