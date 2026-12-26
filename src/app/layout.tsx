import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "DeskBridge — Private Phone-to-PC Remote Control & Browser Attachment Bridge",
  description:
    "Control your Windows PC privately from your Android phone. Touchpad, keyboard, approved file & APK transfers, website voice controls, and direct phone-to-Chrome attachments for ChatGPT & more.",
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "DeskBridge — Private Phone-to-PC Remote Control",
    description:
      "Local-first remote control, file transfer, and phone-to-ChatGPT browser attachment bridge for Windows 10 & 11.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col bg-[#08090d] text-slate-100 antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
