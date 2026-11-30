import { Bricolage_Grotesque, Caveat, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const display = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], weight: ["700", "800"] });
const hand = Caveat({ variable: "--font-caveat", subsets: ["latin"], weight: ["600"] });

export const metadata = {
  title: { default: "Feedback Box: build what users actually want", template: "%s · Feedback Box" },
  description: "Collect ideas from your users, let them upvote, and share a public roadmap. Free.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${display.variable} ${hand.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-base-100 font-sans text-base-content">{children}</body>
    </html>
  );
}
