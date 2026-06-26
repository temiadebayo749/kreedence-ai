import type { Metadata } from "next";
import "./globals.css";
import WalletProvider from "@/components/providers/WalletProvider";
import Nav from "@/components/layout/Nav";

export const metadata: Metadata = {
  title: "Kreedence — Private AI Credit on Solana",
  description:
    "Private AI credit scoring, tier-gated yield vaults, and time-locked inheritance on Solana.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <WalletProvider>
          <div className="app-shell">
            <Nav />
            <main>{children}</main>
          </div>
        </WalletProvider>
      </body>
    </html>
  );
}
