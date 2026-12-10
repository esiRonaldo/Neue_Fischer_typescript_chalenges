import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Code Snippet Library",
  description: "A small library of useful code snippets",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${jetBrainsMono.variable}`}>
      <head>
        <style>{`
          body {
            font-family: var(--font-inter), sans-serif;
            line-height: 1.5;
          }
          h1, h2 {
            line-height: 1.2;
          }
          pre, code {
            font-family: var(--font-mono), monospace;
          }
          pre {
            background: #f4f4f4;
            padding: 1rem;
            overflow-x: auto;
          }
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
