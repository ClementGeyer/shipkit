import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Footer from "./components/Free - 1/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: "400"
});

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
    <html lang="en" data-theme="light">
      <body className={poppins.className}>
        <main className="h-fit min-h-[70vh] text-poppins">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
