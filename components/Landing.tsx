"use client";

import { useEffect } from "react";
import { PreviewProvider } from "./PreviewProvider";
import { BookingBar } from "./landing/BookingBar";
import { CareCatalog, SignalCatalog } from "./landing/Catalogs";
import { Contact, Faq, FloatingContact, Footer } from "./landing/Closing";
import { Asymmetric, ConversationFrame, Editorial } from "./landing/EditorialSections";
import { Header, Hero, Promo } from "./landing/HeaderHero";

export function Landing() {
  useEffect(() => {
    const site = document.querySelector(".site");
    if (!site || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    site.classList.add("motion-ready");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });

    site.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <PreviewProvider>
      <div className="site">
        <Header />
        <main>
          <Promo />
          <Hero />
          <BookingBar />
          <Editorial />
          <CareCatalog />
          <ConversationFrame />
          <SignalCatalog />
          <Asymmetric />
          <Faq />
          <Contact />
        </main>
        <Footer />
        <FloatingContact />
      </div>
    </PreviewProvider>
  );
}
