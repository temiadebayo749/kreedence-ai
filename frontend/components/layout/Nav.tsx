"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";

const LINKS = [
  { href: "/credit", label: "Credit" },
  { href: "/evaluate", label: "Evaluate" },
  { href: "/yield", label: "Yield" },
  { href: "/inheritance", label: "Inheritance" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="nav">
      <Link href="/" className="nav-brand">
        <span className="nav-mark" />
        Kreedence
      </Link>
      <nav className="nav-links">
        {LINKS.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={pathname === href ? "nav-link active" : "nav-link"}
          >
            {label}
          </Link>
        ))}
      </nav>
      <WalletMultiButton />
    </header>
  );
}
