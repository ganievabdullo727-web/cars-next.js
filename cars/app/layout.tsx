import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="min-h-screen  text-white ">

        <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/80 backdrop-blur-md">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-8 py-5">
            <Link href="/" className="flex items-center gap-2 text-2xl font-extrabold tracking-widest">
              <span className="text-red-500">G</span>
              <span>AUTO</span>
            </Link>

            <div className="flex items-center gap-8 text-sm font-medium text-neutral-400">
              <Link href="/" className="transition hover:text-white">Главная</Link>
              <Link href="/cars" className="transition hover:text-white">Машины</Link>
              <Link href="/about" className="transition hover:text-white">О нас</Link>
              <Link
                href="/cars"
                className="rounded-full bg-red-500 px-5 py-2 font-semibold text-white transition hover:bg-red-600"
              >
                Тест-драйв
              </Link>
            </div>
          </nav>
        </header>

        <main className="mx-auto max-w-6xl px-8 py-12">{children}</main>

        {/* FOOTER */}
        <footer className="mt-24 border-t border-white/10 bg-neutral-900/50">
          <div className="mx-auto grid max-w-6xl gap-10 px-8 py-12 md:grid-cols-3">
            <div>
              <p className="mb-3 text-xl font-extrabold tracking-widest">
                <span className="text-red-500">G</span> AUTO
              </p>
              <p className="text-sm text-neutral-400">
                Mercedes G-Class. Мощь, характер и статус.
              </p>
            </div>

            <div>
              <p className="mb-3 font-semibold">Навигация</p>
              <div className="flex flex-col gap-2 text-sm text-neutral-400">
                <Link href="/" className="hover:text-white">Главная</Link>
                <Link href="/cars" className="hover:text-white">Машины</Link>
                <Link href="/about" className="hover:text-white">О нас</Link>
              </div>
            </div>

            <div>
              <p className="mb-3 font-semibold">Контакты</p>
              <div className="flex flex-col gap-2 text-sm text-neutral-400">
                <span>📞 +992 00 000 00 00</span>
                <span>✉️ info@gauto.com</span>
                <span>📍 Душанбе</span>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 py-5 text-center text-xs text-neutral-500">
            © 2026 G AUTO. Все права защищены.
          </div>
        </footer>
      </body>
    </html>
  );
}