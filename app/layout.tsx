import type { Metadata } from "next";
import localFont from 'next/font/local'
import "./globals.css";
import { cn } from "@/lib/utils";

const oxanium = localFont({
  src: '../public/fonts/Oxanium-VariableFont_wght.ttf',
  variable:'--font-sans',
})



export const metadata: Metadata = {
  title: "DumpDrop",
  description: "Quickly share small files in realtime",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", "font-sans", oxanium.variable)}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
