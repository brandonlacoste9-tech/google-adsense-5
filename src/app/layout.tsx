import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Monetize Pro | Institutional AdSense Strategy & Yield Optimization",
  description: "Learn how to build, scale, and optimize high-yield digital publishing assets using Google AdSense.",
  other: {
    "google-adsense-account": "ca-pub-4276130467303652"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script 
          async 
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4276130467303652"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body>
        <div className="bg-vault text-white py-2 text-center text-xs font-bold uppercase tracking-[0.2em]">
          <span className="text-wealth-light">Live Signal:</span> Global RPMs up 14% this quarter. <span className="underline ml-2 cursor-pointer text-gold">Access the Report</span>
        </div>
        {children}
      </body>
    </html>
  );
}
