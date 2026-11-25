import React from "react";

const About = () => {
  return (
    <div className="space-y-24">
      <section className="relative overflow-hidden rounded-3xl">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxIMJZBzNf9ecqzzQ7szeSotqxfZL-q4ChKDFLmrbfBRmbxMBDKiRUtiLh&s=10"
          alt="Mercedes G-Class"
          className="h-[420px] w-full object-cover"
        />
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/30 to-transparent p-10">
          <h1 className="text-5xl font-extrabold md:text-6xl">
            О <span className="text-red-500">нас</span>
          </h1>
          <p className="mt-3 max-w-xl text-neutral-300">
            Мы продаём не просто машины. Мы продаём легенду.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl text-center">
        <h2 className="mb-6 text-4xl font-bold">Наша история</h2>
        <p className="text-lg leading-relaxed text-neutral-400">
          Мы начали с любви к Mercedes G-Class. Сегодня помогаем найти идеальный
          Гелик: от дизеля до AMG и электро-версии.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 p-8 text-center">
          <div className="mb-4 text-5xl">🎯</div>
          <h3 className="mb-2 text-xl font-semibold">Миссия</h3>
          <p className="text-neutral-400">
            Сделать мечту о Гелике реальностью.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 p-8 text-center">
          <div className="mb-4 text-5xl">🤝</div>
          <h3 className="mb-2 text-xl font-semibold">Честность</h3>
          <p className="text-neutral-400">Прозрачные цены и история авто.</p>
        </div>
        <div className="rounded-2xl border border-white/10 p-8 text-center">
          <div className="mb-4 text-5xl">⚡</div>
          <h3 className="mb-2 text-xl font-semibold">Скорость</h3>
          <p className="text-neutral-400">Оформление за один день.</p>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-6 text-center md:grid-cols-4">
        <div className="rounded-2xl bg-white/5 p-6">
          <p className="text-4xl font-extrabold text-red-500">10</p>
          <p className="mt-1 text-neutral-400">Лет опыта</p>
        </div>
        <div className="rounded-2xl bg-white/5 p-6">
          <p className="text-4xl font-extrabold text-red-500">500+</p>
          <p className="mt-1 text-neutral-400">Продано</p>
        </div>
        <div className="rounded-2xl bg-white/5 p-6">
          <p className="text-4xl font-extrabold text-red-500">15</p>
          <p className="mt-1 text-neutral-400">Экспертов</p>
        </div>
        <div className="rounded-2xl bg-white/5 p-6">
          <p className="text-4xl font-extrabold text-red-500">24/7</p>
          <p className="mt-1 text-neutral-400">Поддержка</p>
        </div>
      </section>

      <section className="rounded-3xl bg-gradient-to-r from-red-600 to-red-500 p-12 text-center">
        <h2 className="mb-3 text-4xl font-extrabold">Свяжись с нами</h2>
        <p className="mb-6 text-red-100">Ответим в течение 15 минут.</p>
        <button className="rounded-full bg-white px-8 py-3 font-semibold text-red-600 transition hover:bg-neutral-100">
          Позвонить
        </button>
      </section>
    </div>
  );
};

export default About;
