"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { usePreview } from "../PreviewProvider";

export function Editorial() {
  const { choose } = usePreview();

  return (
    <section className="editorial" id="conversa">
      <div className="editorial-images" data-reveal>
        <div className="editorial-large">
          <Image
            src="/images/mecanico-motor.jpg"
            alt="Inspeção de um motor em oficina"
            fill
            quality={75}
            sizes="(max-width: 800px) 85vw, 42vw"
          />
        </div>
        <div className="editorial-small">
          <Image
            src="/images/automotive/diagnostic.jpg"
            alt="Mecânico usando equipamento de diagnóstico automotivo"
            fill
            quality={75}
            sizes="(max-width: 800px) 53vw, 22vw"
          />
        </div>
      </div>
      <div className="editorial-copy" data-reveal>
        <p className="eyebrow">UM PONTO DE PARTIDA</p>
        <h2>Comece pelo que<br /><i>você percebeu.</i></h2>
        <div className="fine-rule" />
        <p>
          Não precisa identificar a peça. Anote quando começou, em que situação
          aparece e o que mudou.
        </p>
        <button
          className="link-button"
          onClick={() => choose({ kind: "sintoma", label: "Barulho diferente" })}
        >
          Preparar esse relato <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}

export function ConversationFrame() {
  return (
    <section className="conversation-frame" data-reveal>
      <p className="eyebrow">DETALHES ÚTEIS</p>
      <h2 id="conversation-title">O que vale<br /><i>anotar.</i></h2>
      <div className="frame-list">
        <div><span>01</span><strong>Sintoma</strong><p>O que você percebeu?</p></div>
        <div><span>02</span><strong>Quando acontece</strong><p>Ao ligar, frear, virar ou acelerar?</p></div>
        <div><span>03</span><strong>Luz no painel</strong><p>Qual símbolo apareceu?</p></div>
        <div><span>04</span><strong>Ruído ou vibração</strong><p>Em que situação você nota?</p></div>
      </div>
    </section>
  );
}

export function Asymmetric() {
  return (
    <section className="asymmetric">
      <div className="asym-wide" data-reveal>
        <Image
          src="/images/pexels/workshop.jpg"
          alt="Veículos sendo atendidos dentro de uma oficina"
          fill
          quality={75}
          sizes="(max-width: 800px) 100vw, 42vw"
        />
      </div>
      <div className="asym-tall" data-reveal>
        <Image
          src="/images/pexels/undercarriage.jpg"
          alt="Inspeção de componentes na parte inferior de um veículo"
          fill
          quality={75}
          sizes="(max-width: 800px) 100vw, 20vw"
        />
      </div>
      <div className="asym-copy" data-reveal>
        <p className="eyebrow">OBSERVAÇÃO ÚTIL</p>
        <h2>O momento do sinal<br /><i>também importa.</i></h2>
        <p>Anote em que situação apareceu e o que mudou no carro.</p>
      </div>
    </section>
  );
}
