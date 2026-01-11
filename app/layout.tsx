import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";
import CustomCursor from "./components/CustomCursor"; // <--- Import
import Navigation from "./components/Navigation"; // <--- Import
import { Analytics } from "@vercel/analytics/next";

const audiFont = localFont({
  src: [
    { path: './fonts/AudiType-ExtendedNormal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/AudiType-ExtendedBold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-audi',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Audi R26 Concept",
  description: "Emotive Luxury",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={audiFont.variable} suppressHydrationWarning={true}>
        <div className="noise-overlay"></div>
        
        {/* GLOBAL UI ELEMENTS */}
        <CustomCursor />
        <Navigation />

        <SmoothScroll>
          {children}
        </SmoothScroll>
        <Analytics />
      </body>
    </html>
  );
}