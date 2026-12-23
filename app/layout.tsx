import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kamicina — cuidado automotivo",
  description: "Informações sobre cuidados automotivos, sinais comuns e preparação de mensagens para a Kamicina.",
  icons: {
    icon: "/kamicina-icon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
