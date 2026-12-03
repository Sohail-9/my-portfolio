import type { Metadata } from "next";
import "./globals.css";
import { Inter, Space_Grotesk, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import { SpotlightCursor } from "@/components/spotlight-cursor";
import { ScrollProgress } from "@/components/scroll-progress";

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
  title: "Sohail Shaik | Cloud & DevOps Engineer",
  description:
    "Cloud & DevOps Engineer with 4+ years of experience building, migrating, and operating production cloud infrastructure across AWS, Azure, and Cloudflare. Led zero-downtime on-prem to AWS EKS migrations on Terraform, halved incident detection time, and maintained 99.9% uptime.",
  openGraph: {
    title: "Sohail Shaik | Cloud & DevOps Engineer",
    description:
      "Cloud & DevOps Engineer specializing in AWS, Kubernetes, Terraform, Docker, GitHub Actions CI/CD, and Prometheus/Grafana observability.",
    type: "website",
    images: [
      {
        url: "/profile.png",
        width: 1200,
        height: 627,
        alt: "Portrait of Sohail Shaik",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sohail Shaik | Cloud & DevOps Engineer",
    description:
      "Cloud & DevOps Engineer specializing in AWS, Kubernetes, Terraform, Docker, and CI/CD automation.",
    images: ["/profile.png"],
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
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} antialiased min-h-screen selection:bg-violet-500/20 selection:text-violet-950`}
        style={{ backgroundColor: "#f6f5ff" }}
      >
        <ScrollProgress />
        <SpotlightCursor />
        {children}
      </body>
    </html>
  );
}
