"use client";

import { ChevronDown, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { services, symptoms } from "../../lib/data";
import { usePreview } from "../PreviewProvider";

type ChoiceFieldProps = {
  number: string;
  label: string;
  value: string;
  placeholder: string;
  options: readonly string[];
  onChange: (value: string) => void;
};

export function BookingBar() {
  const { choose } = usePreview();
  const [symptom, setSymptom] = useState("");
  const [service, setService] = useState("");

  return (
    <section className="booking-bar" data-reveal aria-labelledby="booking-title">
      <div className="booking-label">
        <span>COMECE POR AQUI</span>
        <h2 id="booking-title">Organize a descoberta.</h2>
      </div>
      <ChoiceField
        number="01"
        label="O que aconteceu?"
        value={symptom}
        placeholder="Selecione um sinal"
        options={symptoms.map((item) => item.label)}
        onChange={setSymptom}
      />
      <ChoiceField
        number="02"
        label="O que você procura?"
        value={service}
        placeholder="Selecione um cuidado"
        options={[...services]}
        onChange={setService}
      />
      <button
        className="rail-button"
        disabled={!symptom && !service}
        onClick={() => choose({
          kind: symptom ? "sintoma" : "serviço",
          label: symptom || service,
        })}
      >
        Preparar mensagem <ArrowRight size={16} />
      </button>
    </section>
  );
}

function ChoiceField({
  number,
  label,
  value,
  placeholder,
  options,
  onChange,
}: ChoiceFieldProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const closeOutside = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <div className="booking-field choice-field" ref={rootRef}>
      <span className="field-number">{number}</span>
      <span className="choice-label">{label}</span>
      <button
        type="button"
        className={`choice-trigger${open ? " is-open" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span>{value || placeholder}</span>
        <ChevronDown size={16} />
      </button>
      {open && (
        <div className="choice-menu" role="listbox" aria-label={label}>
          {options.map((option) => (
            <button
              type="button"
              role="option"
              aria-selected={option === value}
              className={option === value ? "selected" : ""}
              key={option}
              onClick={() => {
                onChange(option);
                setOpen(false);
              }}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
