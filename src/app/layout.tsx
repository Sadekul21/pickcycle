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
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
