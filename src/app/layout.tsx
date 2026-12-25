import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "PickCycle | Waste collection and recycling",
    template: "%s | PickCycle",
  },
  description:
    "Schedule a waste pickup, follow every step and see how much of it was recycled.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="pickcycle">
      <body className="min-h-screen antialiased">
        {children}
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "#0f3b27",
              color: "#f7f9f7",
              fontWeight: 600,
              borderRadius: "12px",
            },
            success: {
              iconTheme: { primary: "#92ff5f", secondary: "#0f3b27" },
            },
          }}
        />
      </body>
    </html>
  );
}
