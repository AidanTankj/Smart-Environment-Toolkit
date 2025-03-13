"use client";
import React, { useEffect, useState } from "react";
import { ConfigProvider } from "../../lib/config";

export default function RootLayout({
  children,
  params: paramsPromise, // Params are now a Promise
}: {
  children: React.ReactNode;
  params: Promise<{ env: string }>; // Extract the environment from the URL
}) {
  const [env, setEnv] = useState<string | null>(null);

  useEffect(() => {
    async function fetchParams() {
      const resolvedParams = await paramsPromise;
      setEnv(decodeURIComponent(resolvedParams.env)); // Unwrap params
    }

    fetchParams();
  }, [paramsPromise]);

  if (!env) return <div>Loading...</div>; // Prevent rendering before params load

  return <ConfigProvider env={env}>{children}</ConfigProvider>;
}
