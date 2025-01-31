import { useRouter } from "next/router";
import RootLayout from "@/app/layout";
import "@/styles/globals.css";
import { AppProps } from "next/app"; // Type definitions for Next.js AppProps

export default function App({ Component, pageProps }: { Component: any; pageProps: any }) {
  const router = useRouter();

  // Check if the current route is the home page ("/")
  const isHomePage = router.pathname === "/";

  return (
    <>
      {isHomePage ? (
        <Component {...pageProps} />
      ) : (
        // For all other pages, wrap with the layout
        <RootLayout>
          <Component {...pageProps} />
        </RootLayout>
      )}
    </>
  );
}

