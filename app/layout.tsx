import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lista de Compras",
  description:
    "Anote, marque os itens no carrinho e some os preços. Preto e dourado.",
};

export const viewport: Viewport = {
  themeColor: "#080909",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
