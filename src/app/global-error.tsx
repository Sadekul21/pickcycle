"use client";

import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import ErrorPage from "./error";

type Props = {
  retry: () => void;
};

export default function GlobalError({ retry }: Props) {
  return (
    <html lang="en" data-theme="pickcycle">
      <title>Something went wrong | PickCycle</title>
      <body className="min-h-screen antialiased">
        <ErrorPage retry={retry} />
      </body>
    </html>
  );
}
