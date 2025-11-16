import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "RUTA Community",
  description: "The global community for motorcycle lovers.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* maknuli smo bg-slate-950 da se vidi tvoja pozadina iz globals.css */}
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
