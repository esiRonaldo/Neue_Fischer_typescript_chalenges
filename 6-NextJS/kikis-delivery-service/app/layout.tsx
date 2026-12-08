import type { Metadata } from "next";
import { Cherry_Bomb_One } from "next/font/google";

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
    <html lang="en" className={cherryBomb.variable}>
      <head>
        <style>{`
          header h1 {
            font-family: var(--font-cherry-bomb);
          }
        `}</style>
      </head>
      <body>
        <header>
          <h1>Kiki’s Delivery Service</h1>
        </header>
        {children}
      </body>
    </html>
  );
}