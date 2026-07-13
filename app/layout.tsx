import type { Metadata } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import { siteConfig } from "@/lib/site";
import { Footer } from "@/components/footer";
import "./globals.css";

const baloo = Baloo_2({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const nunito = Nunito({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: `${siteConfig.name} — Kids Wear Catalog, ${siteConfig.city}`,
  description: `Browse the latest kids' clothing collection from ${siteConfig.name} in ${siteConfig.city}. Boys' and girls' co-ord sets, tees, sweatshirts, frocks and pinafore sets — enquire on WhatsApp or by email.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${baloo.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        {children}
        <Footer />
      </body>
    </html>
  );
}
