import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Nynex | Find Your Perfect Property",
    template: "%s | Nynex",
  },
  description:
    "Discover residential properties, commercial spaces and new launch projects with Nynex. Find the right property for your needs.",
  applicationName: "Nynex",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
