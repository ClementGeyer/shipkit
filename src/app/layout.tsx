import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "./components/Figma/Header";
import Footer from "./components/Figma/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ShipKit",
  description: "NextJS Boilerplate using Prisma, Lucia...",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="coffee">
      <body className={inter.className}>
        <Header />
        <main className="bg-secondary h-fit min-h-[70vh]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
