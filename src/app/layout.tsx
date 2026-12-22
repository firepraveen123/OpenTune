import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AudioSingleton from "@/components/AudioSingleton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OpenTune | Free Tamil Music with Offline & Instant Search",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  description:
    "OpenTune delivers fast, ad-free Tamil music streaming, offline IndexedDB playlists, Top Hits, Trending Now, and instant search.",
  openGraph: {
    title: "OpenTune | Free Tamil Music with Offline & Instant Search",
    description:
      "OpenTune delivers fast, ad-free Tamil music streaming, offline IndexedDB playlists, Top Hits, Trending Now, and instant search.",
    siteName: "OpenTune",
    type: "website",
    images: [{ url: "/og-image.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "OpenTune | Free Tamil Music with Offline & Instant Search",
    description:
      "OpenTune delivers fast, ad-free Tamil music streaming, offline IndexedDB playlists, Top Hits, Trending Now, and instant search.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AudioSingleton />
        {children}
      </body>
    </html>
  );
}
