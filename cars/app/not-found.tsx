import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-8xl font-extrabold text-red-500">404</h1>
      <p className="text-neutral-400">Страница не найдена</p>
      <Link href="/" className="rounded-full bg-red-500 px-6 py-2 hover:bg-red-600">
        На главную
      </Link>
    </div>
  );
}