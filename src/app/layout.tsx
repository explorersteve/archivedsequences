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
      "Browse all nine sequence artworks, artist information, and ERC-1155 contract details.",
    url: "/",
    images: [
      {
        url: "/sequences/sequences-pfp.png",
        width: 400,
        height: 400,
        alt: "Sequences profile",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Sequences | The Vessel",
    description:
      "Browse all nine sequence artworks, artist information, and ERC-1155 contract details.",
    images: ["/sequences/sequences-pfp.png"],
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
