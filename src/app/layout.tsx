import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Syne } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TransitOps - Command Your Model Railroad",
  description: "The all-in-one management platform for model train enthusiasts. Track locomotives, rolling stock, layouts, and operating sessions in one place.",
  keywords: ["model trains", "DCC", "locomotive database", "railroad management", "HO scale", "N scale"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${jakarta.variable} ${syne.variable} font-sans antialiased bg-background text-foreground grain-overlay`}
      >
        {children}
      </body>
    </html>
  );
}
