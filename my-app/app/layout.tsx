import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <nav >
          <div className="flex gap-8 text-sm text-neutral-400">
            <Link href="/" className="hover:text-white">Home</Link>
            <Link href="/product" className="hover:text-white">Product</Link>
          </div>
        </nav>
        <main >{children}</main>
      </body>
    </html>
  );
}