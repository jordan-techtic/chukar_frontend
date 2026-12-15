import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/theme/index.css";
import "@/components/luna-figma/figma-fonts.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Chukar Marketing Calendar",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body className="font-inter antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
