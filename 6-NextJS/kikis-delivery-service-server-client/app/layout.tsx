import type { Metadata } from "next";
import { Cherry_Bomb_One, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

const cherryBomb = Cherry_Bomb_One({
  weight: '400',
  subsets: ['latin'],
  variable: "--font-cherry-bomb",
})
export const metadata: Metadata = {
  title: "Kiki's Delivery Service",
  description: "Delivery requests for Kiki",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable, cherryBomb.variable)}>
      <head>
        <style>{`
          header h1 {
            font-family: var(--font-cherry-bomb);
          }
        `}</style>
      </head>
      <body><ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <header className="flex items-center justify-between bg-brand p-4 text-red-500">
          <h1 className="text-3xl">Kiki’s Delivery Service</h1>
          <ThemeToggle />
        </header>
        {children}
      </ThemeProvider>
      </body>
    </html>
  );
}