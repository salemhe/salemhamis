import type { Metadata } from "next";
import {Poppins, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "900"],
  variable: "--font-poppins",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Salem Hamis - Software Developer Portfolio",
  description: "I build sleek, efficient, and scalable solutions with code. Passionate about beautiful UI, powerful backends, and seamless digital experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // return (
  //   <html
  //     lang="en"
  //     className={`${poppins.variable} ${spaceGrotesk.className} h-full antialiased`}
  //   >
  //     <body className="min-h-full flex flex-col">
  //       <Header />
  //       {children}
  //     </body>
  //   </html>
  // );
  return (
    <html lang="en">
      <body 
        className={`${poppins.variable} $
        {spaceGrotesk.className} h-full antialiased`}
      >
        <Header />
        <main className="bg-white">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

