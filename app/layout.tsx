import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Daniel Marcas — AI Transition Partner",
  description:
    "Helping companies implement AI & automations to accelerate revenue growth and maximise profits.",
  openGraph: {
    title: "Daniel Marcas — AI Transition Partner",
    description:
      "Helping companies implement AI & automations to accelerate revenue growth and maximise profits.",
    url: "https://www.danielmarcas.com",
    siteName: "Daniel Marcas",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Daniel Marcas — AI Transition Partner",
    description:
      "Helping companies implement AI & automations to accelerate revenue growth and maximise profits.",
  },
  metadataBase: new URL("https://www.danielmarcas.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${dmSans.variable}`}>
        {children}
      </body>
    </html>
  );
}
