// layout.tsx (or app.tsx)
"use client";
import React from 'react';
import { ConfigProvider } from '../../lib/config'; // Import ConfigProvider

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ConfigProvider>{children}</ConfigProvider>
      </body>
    </html>
  );
}