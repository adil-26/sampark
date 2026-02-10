import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";

export const metadata: Metadata = {
  title: "RISE Dashboard",
  description: "Project Management Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Topbar />
        <Sidebar />
        <main
          style={{
            marginLeft: "var(--sidebar-width)",
            marginTop: "var(--topbar-height)",
            padding: "20px",
            minHeight: "calc(100vh - var(--topbar-height))",
          }}
        >
          {children}
        </main>
      </body>
    </html>
  );
}
