import type { Metadata } from "next";
import "./globals.css";
import {
  Inter,
  Space_Grotesk,
  JetBrains_Mono,
  Instrument_Serif,
} from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sohailshaik.me"),
  title:
    "Sohail Shaik | AI Engineer · Forward Deployed Engineer (FDE) · Cloud Engineer",
  description:
    "Sohail Shaik builds AI agents, integrates internal tools and deploys applications on AWS. Explore PrettiFlow, OmniqAI and cloud migration work.",
  openGraph: {
    title:
      "Sohail Shaik | AI Engineer · Forward Deployed Engineer (FDE) · Cloud Engineer",
    description:
      "Sohail Shaik builds AI agents, integrates internal tools and deploys applications on AWS. Explore PrettiFlow, OmniqAI and cloud migration work.",
    type: "website",
    images: [
      {
        url: "/headshot.png",
        alt: "Sohail Shaik",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Sohail Shaik | AI Engineer · Forward Deployed Engineer (FDE) · Cloud Engineer",
    description:
      "Sohail Shaik builds AI agents, integrates internal tools and deploys applications on AWS. Explore PrettiFlow, OmniqAI and cloud migration work.",
    images: ["/headshot.png"],
  },
  icons: {
    icon: "/sk-logo.svg",
    shortcut: "/sk-logo.svg",
    apple: "/sk-logo.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      data-theme="dark"
      lang="en"
      className="scroll-smooth"
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} antialiased min-h-screen `}
      >
        {children}
      </body>
    </html>
  );
}
