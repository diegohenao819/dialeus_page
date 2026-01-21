import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/navbar";



// 2. La configuras
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-roboto", // <--- Este nombre es clave
});


export const metadata: Metadata = {
  title: "Dialeus",
  description: "Página oficial de Dialeus, artista musical.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        
        className={`${roboto.variable} antialiased`}
      >
        <Navbar>
        {children}
        </Navbar>
      </body>
    </html>
  );
}
