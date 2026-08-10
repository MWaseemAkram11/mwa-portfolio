import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata = {
  title: "Muhammad Waseem Akram — Senior Full Stack Developer",
  description:
    "Senior Full Stack Developer in Lahore, Pakistan — React, Next.js, Angular, Node.js and Web3. 5+ years shipping production e-commerce and blockchain platforms.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Muhammad Waseem Akram — Senior Full Stack Developer",
    description:
      "React, Next.js, Angular, Node.js and Web3 engineer. UK & EU e-commerce platforms, blockchain products, and SaaS builds.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="font-body scrollbar-thin">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
