import type { Metadata, Viewport } from "next";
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

export const viewport: Viewport = {
  themeColor: "#0b0f17",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://shahnawazshaikh-sde.runs-on.dev"),
  title: "Shahnawaz | Software Engineer Full-Stack &  AI",
  description:
    "Personal engineering portfolio of Shahnawaz. Building digital products, scalable full-stack web applications, and data-driven systems with Next.js, Node.js, and MongoDB.",
  keywords: [
    "Software Engineer",
    "Full-Stack Developer",
    "Next.js",
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Web Development",
    "Portfolio",
  ],
  authors: [{ name: "Shahnawaz" }],
  openGraph: {
    title: "Shahnawaz Shaikh | Software Engineer, Full-Stack & AI",
    description:
      "Building digital products, scalable web applications, and practical AI systems.",
    url: "https://shahnawazshaikh-sde.runs-on.dev",
    siteName: "Shahnawaz Shaikh",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shahnawaz Shaikh | Software Engineer, Full-Stack & AI",
    description:
      "Building digital products, scalable web applications, and practical AI systems.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <head>
        <link
          rel="preload"
          as="fetch"
          href="/3dmodel/Meshy_AI_Chatbot_Conversations_0925062731_texture.glb"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          type="text/css"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[#e4e7ec] text-[#101828] dark:bg-[#0b0f17] dark:text-[#f9fafb]">
        {children}
      </body>
    </html>
  );
}
