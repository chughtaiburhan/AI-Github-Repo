import type { Metadata } from "next";
import { Roboto, Roboto_Condensed, Rubik } from "next/font/google";
import "./globals.css";
import { Providers } from "@/app/providers";

const roboto = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
  variable: "--font-roboto",
});

const robotoCondensed = Roboto_Condensed({
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
  variable: "--font-roboto-condensed",
});

const rubik = Rubik({
  weight: ["300", "400", "500", "700", "900"],
  subsets: ["latin"],
  variable: "--font-rubik",
});

export const metadata: Metadata = {
  title: "AI Tracker – Automated Repo Checker & GitHub Uploader",
  description:
    "AI tool that checks Git repo SEO, code readability, code performance, and automatically uploads the corrected project to GitHub.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="translated-ltr">
      <body
        className={`${roboto.variable} ${robotoCondensed.variable} ${rubik.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
