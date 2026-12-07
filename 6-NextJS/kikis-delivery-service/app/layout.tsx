import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kiki's Delivery Service",
  description: "Delivery requests for Kiki",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}