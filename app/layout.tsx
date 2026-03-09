import type { Metadata } from "next";
import { Syne, Epilogue } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const epilogue = Epilogue({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-epilogue",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Walia Studios Digital — Tech & Digital Products",
  description:
    "Apps, websites, and platforms for businesses and communities. LA-based studio building digital infrastructure for small businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${epilogue.variable} antialiased`}
    >
      <body className="font-epilogue bg-bg text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
