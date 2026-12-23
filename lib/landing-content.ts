type CareItem = {
  title: string;
  kind: "serviço";
  text: string;
  image: string;
};

export const care: CareItem[] = [
  {
    title: "Freios",
    kind: "serviço",
    text: "Pedal, ruído ou distância de frenagem mudaram?",
    image: "/images/pexels/brakes.jpg",
  },
  {
    title: "Óleo",
    kind: "serviço",
    text: "Acompanhe um cuidado básico do motor.",
    image: "/images/automotive/oil-change.jpg",
  },
  {
    title: "Suspensão",
    kind: "serviço",
    text: "Percebeu impacto, desconforto ou instabilidade?",
    image: "/images/automotive/suspension.jpg",
  },
  {
    title: "Alinhamento",
    kind: "serviço",
    text: "O carro puxa para um lado ou o volante mudou?",
    image: "/images/automotive/alignment-garage.jpg",
  },
  {
    title: "Revisão",
    kind: "serviço",
    text: "Considere o conjunto de cuidados do veículo.",
    image: "/images/oficina-equipe.jpg",
  },
];

export const signals = [
  {
    title: "Luz no painel",
    text: "Anote o símbolo, a cor e se a luz permanece acesa ou pisca. Consulte o manual se não reconhecer o aviso.",
    image: "/images/automotive/dashboard-wide.jpg",
  },
  {
    title: "Barulho diferente",
    text: "Registre quando aparece — ao frear, virar, passar por irregularidades ou acelerar.",
    image: "/images/automotive/noise-engine.jpg",
  },
  {
    title: "Carro puxando",
    text: "Observe se acontece em linha reta, ao frear ou em outra situação específica.",
    image: "/images/automotive/tire-check.jpg",
  },
  {
    title: "Dificuldade na partida",
    text: "Anote se o motor demora a ligar, se você ouve um clique ou se algo muda no painel.",
    image: "/images/automotive/starting-dashboard.jpg",
  },
] as const;
