import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { me } from "@/content/portfolio";
import "@/styles/globals.scss";

const display = localFont({ src: "../fonts/Anton-Regular.ttf", variable: "--f-display", display: "swap" });
const serif = localFont({
  src: [
    { path: "../fonts/Lora-Variable.ttf", style: "normal" },
    { path: "../fonts/Lora-Italic-Variable.ttf", style: "italic" },
  ],
  variable: "--f-serif", display: "swap",
});
const body = localFont({ src: "../fonts/DMSans-Variable.ttf", variable: "--f-body", display: "swap" });

const title = `${me.name}, ${me.role}`;
const description = "Full-Stack Developer in Kerala, India, building web applications with the MERN stack and TypeScript. Open to full-time roles.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title, description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};
export const viewport: Viewport = { themeColor: "#08080c" };

// Runs before paint so returning visitors never see the loader flash.
const boot = `document.documentElement.classList.add('js');try{if(sessionStorage.getItem('hc-seen'))document.documentElement.classList.add('seen')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${body.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: boot }} /></head>
      <body>{children}</body>
    </html>
  );
}
