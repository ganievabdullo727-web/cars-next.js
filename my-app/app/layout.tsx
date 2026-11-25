import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <nav>
          <Link href="/">Главная</Link>
          <Link href="/cars">Машины</Link>
          <Link href="/about">О нас</Link>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}