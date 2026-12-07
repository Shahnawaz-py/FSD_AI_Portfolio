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
  themeColor: "#f8f9fb",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Shahnawaz | Software Engineer & Full-Stack Developer",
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
    title: "Shahnawaz | Software Engineer & Full-Stack Developer",
    description:
      "Building digital products and solving real-world problems with modern web technologies and engineering precision.",
    type: "website",
    locale: "en_US",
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
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("portfolio_theme");if(t==="light"){document.documentElement.classList.remove("dark");}else{document.documentElement.classList.add("dark");}}catch(e){}})();`,
          }}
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
