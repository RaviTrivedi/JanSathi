import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JanSaathi / જનસાથી",
  description: "By your side, when you need help.",
  icons: { icon: "/branding/icon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
