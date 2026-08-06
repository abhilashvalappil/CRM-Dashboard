import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CRM Dashboard",
  description: "Advanced Customer Relationship Management Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster
          position="bottom-right"
          richColors
          closeButton
          duration={4000}
          gap={8}
          offset={20}
          toastOptions={{
            classNames: {
              toast:
                "text-sm font-medium rounded-xl shadow-lg border border-border",
              title: "font-semibold",
              description: "text-xs text-muted-foreground",
              closeButton:
                "rounded-lg hover:bg-muted transition-colors",
            },
          }}
        />
      </body>
    </html>
  );
}
