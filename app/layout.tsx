import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Tyler Hand | Full-Stack Engineer",
  description:
    "Full-stack software engineer building type-safe web applications and NLP-powered tools with React, Next.js, TypeScript, Hono, and PostgreSQL.",
  metadataBase: new URL("https://tylerhand.dev"),
  keywords: [
    "Tyler Hand",
    "Full-Stack Software Engineer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Engineer",
    "Hono Backend Developer",
    "Type-Safe API Design",
    "NLP Web Applications",
    "PostgreSQL",
    "Denver Software Engineer",
  ],
  authors: [{ name: "Tyler Hand" }],
  openGraph: {
    title: "Tyler Hand | Full-Stack Software Engineer",
    description:
      "Building high-performance web systems with React, Express, and .NET Core.",
    url: "https://tylerhand.dev",
    siteName: "Tyler Hand Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Tyler Hand Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tyler Hand | Full-Stack Software Engineer",
    description:
      "Building high-performance web systems with React, Express, and .NET Core.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-svh flex flex-col">{children}</body>
    </html>
  );
}
