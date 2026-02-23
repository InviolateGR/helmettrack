import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HelmetTrack - Smart RFID Attendance System",
  description: "Smart RFID Helmet-Based Attendance Management System for College Campus",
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
