"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import { usePreview } from "../PreviewProvider";

export function Faq() {
  return (
    <section className="faq" id="duvidas">
      <div className="faq-title" data-reveal>
        <p className="eyebrow">PERGUNTAS FREQUENTES</p>
        <h2>Dúvidas<br /><i>comuns.</i></h2>
        <p className="faq-lead">Informações para você decidir por onde começar.</p>
      </div>
      <div className="faq-list" data-reveal>
        <details>
          <summary><span>01</span>Preciso saber o nome do serviço?</summary>
          <p>Não. Descreva o que mudou e em que situação percebeu. O sintoma já ajuda a indicar o assunto.</p>
        </details>
        <details>
          <summary><span>02</span>A página faz um diagnóstico?</summary>
          <p>Não. Os sinais ajudam a organizar as informações, mas não identificam a causa. O veículo precisa ser avaliado para isso.</p>
        </details>
        <details>
          <summary><span>03</span>O que posso incluir na mensagem?</summary>
          <p>Conte quando começou, em que situação acontece e se alguma luz apareceu no painel. Inclua apenas o que observou.</p>
        </details>
        <details>
          <summary><span>04</span>Como uso o texto preparado?</summary>
          <p>Revise e edite como quiser; depois, copie para o aplicativo que preferir.</p>
        </details>
      </div>
    </section>
  );
}

export function Contact() {
  const { open } = usePreview();

  return (
    <section className="contact" id="contato" data-reveal>
      <p className="eyebrow">PRÓXIMO PASSO</p>
      <h2>Prepare a mensagem<br /><i>para revisar.</i></h2>
      <button className="contact-cta" onClick={open}>
        Preparar mensagem <ArrowRight size={17} />
      </button>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <strong>KAMICINA</strong>
        <span>Informação clara para cuidar do seu carro.</span>
        <span>© 2026</span>
      </div>
      <div className="footer-grid">
        <div>
          <p className="footer-label">CUIDADOS</p>
          <a href="#cuidados">Freios, óleo e suspensão</a>
          <a href="#cuidados">Alinhamento e revisão</a>
          <a href="#sinais">Reconhecer um sinal</a>
        </div>
        <div>
          <p className="footer-label">NAVEGAÇÃO</p>
          <a href="#conversa">Como começar</a>
          <a href="#duvidas">Perguntas frequentes</a>
          <a href="#contato">Preparar mensagem</a>
        </div>
        <div>
          <p className="footer-label">MENSAGEM</p>
          <p>Revise e copie o texto antes de continuar pelo aplicativo que preferir.</p>
        </div>
      </div>
      <div className="footer-links">
        <details>
          <summary>Privacidade</summary>
          <p>As escolhas ficam nesta página e não são armazenadas.</p>
        </details>
        <details>
          <summary>WhatsApp</summary>
          <p>A mensagem preparada pode ser revisada e copiada.</p>
        </details>
        <details>
          <summary>Contato</summary>
          <p>Escolha o próximo passo depois de revisar o texto.</p>
        </details>
      </div>
    </footer>
  );
}

export function FloatingContact() {
  const { open } = usePreview();

  return (
    <button className="floating-contact" onClick={open} aria-label="Preparar mensagem">
      <MessageCircle size={19} />
      <span>Preparar mensagem</span>
    </button>
  );
}
