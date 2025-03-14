"use client";
import React, { useEffect, useState } from "react";
import { ConfigProvider } from "../../lib/config";
import Image from "next/image";
import loadinglogo from "@/public/cheetologo.png"; // Import your image

export default function RootLayout({
  children,
  params: paramsPromise,
}: {
  children: React.ReactNode;
  params: Promise<{ env: string }>;
}) {
  const [env, setEnv] = useState<string | null>(null);

  useEffect(() => {
    async function fetchParams() {
      const resolvedParams = await paramsPromise;
      setEnv(decodeURIComponent(resolvedParams.env));
    }

    fetchParams();
  }, [paramsPromise]);

  if (!env)
    return (
      <div className="bg-orange-500 w-full h-full justify-center items-center flex fixed">
        <Image
          className="  mx-auto"
          src={loadinglogo.src}
          alt="Spinning Image"
          style={{
            animation: "spin 2s linear infinite", // Apply the animation
            width: 100,
            height: 100,
          }}
          width={100}
          height={100}
        />
      </div>
    );

  return <ConfigProvider env={env}>{children}</ConfigProvider>;
}
