import "./admin.css";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { isAdmin } from "@/lib/adminSession";
import { LOCAL } from "@/lib/store";
import { logout } from "./actions";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], display: "swap" });

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const signedIn = await isAdmin();
  return (
    <div className={`adm ${jakarta.variable}`}>
      <div className="admtop"><div className="wrap">
        <Link className="logo" href="/admin"><Image src="/logo.svg" alt="" width={32} height={32} />Admin</Link>
        {signedIn && (
          <nav>
            <Link href="/admin">Leads</Link>
            <Link href="/admin/settings">Prices and status</Link>
            <Link href="/admin/pages">Pages</Link>
            <Link href="/" target="_blank">View site</Link>
            <form action={logout}><button type="submit">Sign out</button></form>
          </nav>
        )}
      </div></div>
      {LOCAL && <p className="admlocal">Local mode: data is saved to .local-data.json, not Firestore.</p>}
      <main className="wrap">{children}</main>
    </div>
  );
}
