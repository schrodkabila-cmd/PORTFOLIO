import type { Metadata } from "next";
import { Space_Mono, Anton } from "next/font/google";
import "./globals.css";

const anton = Anton({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400"],
});

const spaceMono = Space_Mono({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Creative Developer — Portfolio",
  description:
    "A creative developer crafting immersive digital experiences with modern web technologies, 3D graphics, and thoughtful design.",
  keywords: [
    "portfolio",
    "creative developer",
    "frontend engineer",
    "web developer",
    "React",
    "Three.js",
  ],
  openGraph: {
    title: "Creative Developer Portfolio",
    description: "Crafting immersive digital experiences with modern web technologies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${spaceMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#08080a] text-zinc-100">
        {children}
      </body>
    </html>
  );
}
