import type { Metadata } from "next";
import localFont from "next/font/local";
import { Pinyon_Script } from "next/font/google";
import logoHitamH from "@/assets/logo/logohitamH.png";
import "./globals.css";

const interVariable = localFont({
  src: [
    {
      path: "./fonts/Inter-VariableFont_opsz,wght.ttf",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "./fonts/Inter-Italic-VariableFont_opsz,wght.ttf",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

const pinyonScript = Pinyon_Script({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pinyon",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Honesstudio — Independent Visual Production & Digital Content Agency",
  description:
    "Honesstudio is an independent creative agency specializing in photography, videography, event documentation, and social media content production.",
  icons: {
    icon: [{ url: logoHitamH.src, type: "image/png" }],
    shortcut: [logoHitamH.src],
    apple: [{ url: logoHitamH.src, type: "image/png" }],
  },
  keywords: [
    "Honesstudio",
    "Creative Agency",
    "Visual Production",
    "Photography",
    "Videography",
    "Event Documentation",
    "Social Media Content Production",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${interVariable.variable} ${pinyonScript.variable}`}
    >
      <body className="bg-pine-950 text-pine-25 antialiased selection:bg-pine-600 selection:text-pine-25">
        {children}
      </body>
    </html>
  );
}
