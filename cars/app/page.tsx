import React from "react";

const Home = () => {
  return (
    <div className="space-y-24">
      <section className="relative overflow-hidden rounded-3xl">
        <img
          src="https://mercedes-tashkent.uz/sites/default/files/available-cars/%D0%A0%D0%A0%D0%A0.png"
          alt="Mercedes G-Class"
          className="h-[560px] w-full object-cover"
        />
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/30 to-transparent p-10">
          <span className="mb-3 w-fit rounded-full bg-red-500/20 px-4 py-1 text-sm text-red-400">
            Легенда внедорожников
          </span>
          <h1 className="text-5xl font-extrabold md:text-7xl">
            Mercedes <span className="text-red-500">G-Class</span>
          </h1>
          <p className="mt-3 max-w-xl text-neutral-300">
            Гелик. Мощь, характер и статус в одном кузове.
          </p>
          <div className="mt-6 flex gap-4">
            <button className="rounded-full bg-red-500 px-8 py-3 font-semibold transition hover:bg-red-600">
              Подробнее
            </button>
            <button className="rounded-full border border-white/30 px-8 py-3 font-semibold transition hover:bg-white/10">
              Тест-драйв
            </button>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-6 text-center md:grid-cols-4">
        <div className="rounded-2xl bg-white/5 p-6">
          <p className="text-4xl font-extrabold text-red-500">1979</p>
          <p className="mt-1 text-neutral-400">Год рождения</p>
        </div>
        <div className="rounded-2xl bg-white/5 p-6">
          <p className="text-4xl font-extrabold text-red-500">585</p>
          <p className="mt-1 text-neutral-400">л.с. в G 63</p>
        </div>
        <div className="rounded-2xl bg-white/5 p-6">
          <p className="text-4xl font-extrabold text-red-500">3</p>
          <p className="mt-1 text-neutral-400">Блокировки дифф.</p>
        </div>
        <div className="rounded-2xl bg-white/5 p-6">
          <p className="text-4xl font-extrabold text-red-500">4x4</p>
          <p className="mt-1 text-neutral-400">Полный привод</p>
        </div>
      </section>

      <section>
        <div className="mb-10 flex items-end justify-between">
          <h2 className="text-4xl font-bold">Модели</h2>
          <a href="/cars" className="text-red-400 hover:text-red-500">
            Все машины →
          </a>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="group overflow-hidden rounded-2xl bg-white/5 transition hover:-translate-y-1 hover:bg-white/10">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcO_qcD63DZsYfrZQJIVxTC4bYLCKa5ncWlk_Yv_v8gg&s=10"
              alt="G 450 d"
              className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold">G 450 d</h3>
              <p className="text-neutral-400">367 л.с. · 6.4 сек до 100</p>
              <p className="mt-3 text-2xl font-bold text-red-500">
                от $140 000
              </p>
            </div>
          </div>

          <div className="group overflow-hidden rounded-2xl bg-white/5 transition hover:-translate-y-1 hover:bg-white/10">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8hBTdqntMhVcdfmpTD_tMRaKeqLENYJgCXdysQYyP2uf0o2hgbWk_chfc&s=10"
              alt="G 63 AMG"
              className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold">G 63 AMG</h3>
              <p className="text-neutral-400">585 л.с. · 4.5 сек до 100</p>
              <p className="mt-3 text-2xl font-bold text-red-500">
                от $200 000
              </p>
            </div>
          </div>

          <div className="group overflow-hidden rounded-2xl bg-white/5 transition hover:-translate-y-1 hover:bg-white/10">
            <img
              src="https://zemods.ru/uploads/posts/2024-03/bmg_mb-g-7.png"
              alt="G 580 EQ"
              className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold">G 580 EQ</h3>
              <p className="text-neutral-400">587 л.с. · 4.7 сек до 100</p>
              <p className="mt-3 text-2xl font-bold text-red-500">
                от $180 000
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-10 text-center text-4xl font-bold">Почему Гелик</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 p-8 text-center">
            <div className="mb-4 text-5xl">⛰️</div>
            <h3 className="mb-2 text-xl font-semibold">Проходимость</h3>
            <p className="text-neutral-400">
              Рамная конструкция и три блокировки.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 p-8 text-center">
            <div className="mb-4 text-5xl">🔥</div>
            <h3 className="mb-2 text-xl font-semibold">Мощь</h3>
            <p className="text-neutral-400">Двигатели от дизеля до AMG V8.</p>
          </div>
          <div className="rounded-2xl border border-white/10 p-8 text-center">
            <div className="mb-4 text-5xl">👑</div>
            <h3 className="mb-2 text-xl font-semibold">Статус</h3>
            <p className="text-neutral-400">Узнаваемый силуэт уже 45 лет.</p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-10 text-center text-4xl font-bold">Отзывы</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-white/5 p-6">
            <p className="mb-3 text-yellow-400">★★★★★</p>
            <p className="text-neutral-300">
              Мечта сбылась. Звук AMG просто огонь.
            </p>
            <p className="mt-4 font-semibold">Алексей</p>
          </div>
          <div className="rounded-2xl bg-white/5 p-6">
            <p className="mb-3 text-yellow-400">★★★★★</p>
            <p className="text-neutral-300">Едет везде, выглядит шикарно.</p>
            <p className="mt-4 font-semibold">Дильшод</p>
          </div>
          <div className="rounded-2xl bg-white/5 p-6">
            <p className="mb-3 text-yellow-400">★★★★★</p>
            <p className="text-neutral-300">
              Лучший внедорожник, не жалею ни дня.
            </p>
            <p className="mt-4 font-semibold">Марат</p>
          </div>
        </div>
      </section>

      <section className="rounded-3xl bg-gradient-to-r from-red-600 to-red-500 p-12 text-center">
        <h2 className="mb-3 text-4xl font-extrabold">Готов за руль Гелика?</h2>
        <p className="mb-6 text-red-100">
          Запишись на тест-драйв прямо сейчас.
        </p>
        <button className="rounded-full bg-white px-8 py-3 font-semibold text-red-600 transition hover:bg-neutral-100">
          Записаться
        </button>
      </section>

      <footer className="border-t border-white/10 pt-8 text-center text-sm text-neutral-500">
        © 2026 AUTO. Все права защищены.
      </footer>
    </div>
  );
};

export default Home;
