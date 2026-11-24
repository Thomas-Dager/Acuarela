import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/layout/AppShell";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Acuarela Studio",
  description:
    "Tu estudio personal de acuarela: mezcla sustractiva realista, cuentagotas de fotos, taller de agua y campus paso a paso.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Acuarela Studio",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="font-sans antialiased bg-[#FFFFFF] text-[#171717]">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
