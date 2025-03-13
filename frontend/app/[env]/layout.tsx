"use client";
import React from "react";
import { ConfigProvider } from "../../lib/config";

export default function RootLayout({
  children,
  params, // Get params from Next.js
}: {
  children: React.ReactNode;
  params: { env: string }; // Extract the environment from the URL
}) {
  console.log("Params received in layout:", params);

  return (
    <html lang="en">
      <body>
        <ConfigProvider env={decodeURIComponent(params.env)}>
          {children}
        </ConfigProvider>
      </body>
    </html>
  );
}
