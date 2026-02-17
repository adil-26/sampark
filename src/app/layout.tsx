import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "RISE Dashboard",
  description: "Project Management Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <Topbar />
        <Sidebar />
        <main
          style={{
            marginLeft: "var(--sidebar-width)",
            marginTop: "var(--topbar-height)",
            minHeight: "calc(100vh - var(--topbar-height))",
            padding: "18px",
          }}
        >
          {children}
        </main>
      </body>
    </html>
  );
}
