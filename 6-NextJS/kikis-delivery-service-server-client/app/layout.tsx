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
    <html lang="en" className={cn(geist.variable, cherryBomb.variable)} suppressHydrationWarning>
      <body><ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <header className="flex items-center justify-between bg-brand p-4 text-white">
          <h1 className="font-display text-3xl">Kiki’s Delivery Service</h1>
          <ThemeToggle />
        </header>
        <div className="mx-auto max-w-3xl p-6">
        {children}
        </div>
      </ThemeProvider>
      </body>
    </html>
  );
}