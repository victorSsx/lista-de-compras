import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lista de Compras",
  description:
    "Anote, marque os itens no carrinho e some os preços. Preto e dourado.",
  appleWebApp: {
    capable: true,
    title: "Compras",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  themeColor: "#080909",
};

// Aplica o tema salvo antes da pintura, evitando flash de tema errado.
const themeScript = `try{var t=localStorage.getItem('lista-tema')||'dark';document.documentElement.setAttribute('data-theme',t);}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" data-theme="dark">
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
