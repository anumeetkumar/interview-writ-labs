import "@/styles/globals.css";
import type { AppProps } from "next/app";
import React from "react";
import StoreProvider from "./lib/components/StoreProvider";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <React.StrictMode>
      <StoreProvider>
        <Component {...pageProps} />
      </StoreProvider>
    </React.StrictMode>
  );
}
