import type { Metadata } from "next";
import { Familjen_Grotesk } from "next/font/google";
import "./globals.css";

// Open Font License, served from our own domain by next/font
const familjen = Familjen_Grotesk({ subsets: ["latin"], variable: "--font-familjen" });

const description =
  "Computer Engineering senior at Notre Dame, graduating May 2027. Software, data, and hardware projects, experience, and resume.";

export const metadata: Metadata = {
  metadataBase: new URL("https://marcoscisneros.vercel.app"),
  title: "Marcos Cisneros, Computer Engineering at Notre Dame",
  description,
  openGraph: {
    title: "Marcos Cisneros, Computer Engineering at Notre Dame",
    description,
    type: "website",
  },
  // big image instead of a small thumbnail; the image itself is opengraph-image.png
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={familjen.variable}>
      <body>{children}</body>
    </html>
  );
}
