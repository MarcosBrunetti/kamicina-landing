export type Selection = { kind: "sintoma" | "serviço"; label: string };

export const services = ["Revisão", "Óleo", "Freios", "Suspensão", "Alinhamento"] as const;

export const symptoms = [
  { label: "Luz no painel", note: "Quero entender o sinal" },
  { label: "Barulho diferente", note: "Algo mudou ao dirigir" },
  { label: "Carro puxando", note: "A direção não está igual" },
  { label: "Não reconheço a luz", note: "Prefiro consultar o manual" },
] as const;

export function messageFor(selection: Selection | null): string {
  if (!selection) return "Olá! Quero pedir informações sobre uma revisão do meu carro.";
  if (selection.kind === "sintoma") {
    return `Olá! Percebi este sinal: ${selection.label}. Gostaria de saber como posso prosseguir.`;
  }
  return `Olá! Tenho interesse em ${selection.label}. Gostaria de saber como posso prosseguir.`;
}
