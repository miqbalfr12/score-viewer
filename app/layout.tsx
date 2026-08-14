import type {Metadata} from "next";
import {Geist, Geist_Mono} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
 variable: "--font-geist-sans",
 subsets: ["latin"],
});

const geistMono = Geist_Mono({
 variable: "--font-geist-mono",
 subsets: ["latin"],
});

export const metadata: Metadata = {
 metadataBase: new URL("https://garut-horsebow-scoring.vercel.app"),

 title: "Garut Horsebow Scoring",
 description:
  "Papan skor real-time untuk kejuaraan Garut Scoring Horsebow - 15 Agustus 2026 di SOR Raa Adiwijaya.",
 openGraph: {
  title: "Garut Horsebow Scoring - Live Score",
  description: "Pantau skor dan peringkat peserta secara real-time di sini!",
  url: "/",
  siteName: "Garut Horsebow Scoring",
  images: [
   {
    url: "/opengraph-image.png",
    width: 1200,
    height: 630,
    alt: "Garut Horsebow Scoring Preview",
   },
  ],
  locale: "id_ID",
  type: "website",
 },
};

export default function RootLayout({children}: LayoutProps<"/">) {
 return (
  <html
   lang="en"
   className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
   <body className="min-h-full flex flex-col">{children}</body>
  </html>
 );
}
