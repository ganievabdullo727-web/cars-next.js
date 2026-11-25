"use client";

export default function Error() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-4xl font-bold">Что-то пошло не так</h1>
      <p className="text-neutral-400">Обнови страницу.</p>
    </div>
  );
}
