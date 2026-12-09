import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "USERHUB",
  description: "Practical IT learning and coaching for students.",
  icons: {
    icon: "/USERHUB.svg",
  },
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
