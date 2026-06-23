import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#000011",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://sharankumar.dev"),
  title: {
    default: "Sharan Kumar | Full Stack Developer",
    template: "%s | Sharan Kumar",
  },
  description:
    "Full Stack Developer with 2+ years of experience building modern, scalable web applications. Expert in Next.js, React, NestJS, and TypeScript.",
  keywords: [
    "Full Stack Developer",
    "Web Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "NestJS",
    "Node.js",
    "Frontend Developer",
    "Backend Developer",
    "Sharan Kumar",
  ],
  authors: [{ name: "Sharan Kumar", url: "https://sharankumar.dev" }],
  creator: "Sharan Kumar",
  publisher: "Sharan Kumar",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sharankumar.dev",
    siteName: "Sharan Kumar Portfolio",
    title: "Sharan Kumar | Full Stack Developer",
    description:
      "Full Stack Developer with 2+ years of experience building modern, scalable web applications.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Sharan Kumar - Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sharan Kumar | Full Stack Developer",
    description:
      "Full Stack Developer with 2+ years of experience building modern, scalable web applications.",
    images: ["/og-image.png"],
    creator: "@sharan",
  },
  verification: {
    google: "google-site-verification-code",
  },
  alternates: {
    canonical: "https://sharankumar.dev",
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} dark h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-full flex flex-col bg-[#000011] text-white">
        {children}
      </body>
    </html>
  );
}
