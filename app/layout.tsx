import type { Metadata } from "next";
import { DM_Sans, Syne } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Mariano Enzo Quiroga | Fullstack Developer",
  description:
    "Portfolio de Mariano Enzo Quiroga. Desarrollador Fullstack Senior especializado en React, Next.js, NestJS y Node.js. Argentina.",
  openGraph: {
    title: "Mariano Enzo Quiroga | Fullstack Developer",
    description:
      "Desarrollador Fullstack Senior especializado en React, Next.js, NestJS y Node.js.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body
        className={`${dmSans.variable} ${syne.variable} font-sans antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
