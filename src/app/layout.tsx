import type { Metadata } from "next";
import { Source_Serif_4 } from "next/font/google";
import "./globals.css";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sequences-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sequences.thevessel.fun"),
  title: "Sequences",
  description:
    "A public archive of on-chain sequence artworks for The Vessel — contract details, contributing artists, and wallet-free artwork viewing.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Sequences | The Vessel",
    description:
      "Browse all sequence artworks, artist information, and ERC-1155 contract details.",
    url: "/",
    images: [
      {
        url: "/sequences/sequences-og.png",
        width: 1024,
        height: 1024,
        alt: "Sequences",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Sequences | The Vessel",
    description:
      "Browse all sequence artworks, artist information, and ERC-1155 contract details.",
    images: ["/sequences/sequences-og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={sourceSerif.variable}>{children}</body>
    </html>
  );
}
