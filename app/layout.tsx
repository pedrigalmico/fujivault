import type { Metadata, Viewport } from "next";
import { Syne, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FujiVault — Fujifilm Recipe Library",
  description:
    "Discover beautiful Fujifilm film simulation recipes. Browse by mood, find your look, and get step-by-step camera setup guides.",
  openGraph: {
    title: "FujiVault — Fujifilm Recipe Library",
    description:
      "Discover beautiful Fujifilm film simulation recipes. Browse by mood, find your look, and get step-by-step camera setup guides.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#080808",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${instrumentSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
        {/* Demo seed: runs synchronously before React hydration so useEffect reads pre-seeded localStorage */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{
  var params=new URLSearchParams(window.location.search);
  if(params.get('seed')==='1'&&!localStorage.getItem('demo_seeded')){
    localStorage.setItem('fv_camera',JSON.stringify({model:'X-T5',gen:'X-Trans V'}));
    localStorage.setItem('fv_favorites',JSON.stringify(['tokyo-twilight','monochrome-soul','golden-hour-warmth','velvia-punch','neon-nights']));
    localStorage.setItem('demo_seeded','1');
  }
}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-dvh bg-bg-primary text-text-primary">
        {children}
      </body>
    </html>
  );
}
