import type { Metadata } from "next";
import { Archivo_Narrow } from "next/font/google";
import GlobalStyle from "@/styles/globalStyles";

const archivoNarrow = Archivo_Narrow({
  variable: "--font-archivo-narrow",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "3D Model Viewer | Made with Three.js",
  description: "A Three.js 3D model renderer built to learn how it works and explore the potential of Three.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${archivoNarrow.variable}`}>
      <body>
        <GlobalStyle />
        {children}
      </body>
    </html>
  );
}
