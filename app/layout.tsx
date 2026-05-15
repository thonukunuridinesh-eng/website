import type { Metadata } from "next";
import "./globals.css";
import ScrollProvider from "../components/ScrollProvider";

export const metadata: Metadata = {
  title: "JGUNI Redesign",
  description: "Built with Next.js and Framer Motion",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ScrollProvider>
          {children}
        </ScrollProvider>
      </body>
    </html>
  );
}
