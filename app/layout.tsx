import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import { profile } from "@/data/content";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const serif = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  style: ["normal", "italic"],
  weight: ["400", "500"],
});

const description = `${profile.name}: ${profile.role} at ${profile.company}. Full-stack engineer working with React, Next.js, Nuxt.js, Laravel, PHP and Node.js.`;

export const metadata: Metadata = {
  // Origin only: asset paths already include the base path.
  metadataBase: new URL(new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").origin),
  title: `${profile.name} · ${profile.role}`,
  description,
  openGraph: {
    title: profile.name,
    description,
    type: "profile",
    images: [profile.photo],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f4" },
    { media: "(prefers-color-scheme: dark)", color: "#141413" },
  ],
};

// Runs before paint so the saved (or system) theme applies without a flash.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
