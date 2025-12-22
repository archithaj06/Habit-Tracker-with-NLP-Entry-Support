import type { Metadata } from "next";
// import "./globals.css"; // Ensure this file exists, or remove this line

export const metadata: Metadata = {
  title: "NLP Habit Tracker",
  description: "Log habits using natural language",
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