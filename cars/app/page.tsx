
import { useTranslations } from "next-intl";
import React from "react";

const Home = () => {
  const t = useTranslations("HomePage");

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
            {t("legend")}
          </span>

          <h1 className="text-5xl font-extrabold md:text-7xl">
            Mercedes <span className="text-red-500">G-Class</span>
          </h1>

          <p className="mt-3 max-w-xl text-neutral-300">
            {t("description")}
          </p>

          <div className="mt-6 flex gap-4">
            <button className="rounded-full bg-red-500 px-8 py-3 font-semibold transition hover:bg-red-600">
              {t("details")}
            </button>

            <button className="rounded-full border border-white/30 px-8 py-3 font-semibold transition hover:bg-white/10">
              {t("testDrive")}
            </button>
          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="grid grid-cols-2 gap-6 text-center md:grid-cols-4">
        <div className="rounded-2xl bg-white/5 p-6">
          <p className="text-4xl font-extrabold text-red-500">1979</p>
          <p className="mt-1 text-neutral-400">{t("year")}</p>
        </div>

        <div className="rounded-2xl bg-white/5 p-6">
          <p className="text-4xl font-extrabold text-red-500">585</p>
          <p className="mt-1 text-neutral-400">{t("horsepower")}</p>
        </div>

        <div className="rounded-2xl bg-white/5 p-6">
          <p className="text-4xl font-extrabold text-red-500">3</p>
          <p className="mt-1 text-neutral-400">{t("differential")}</p>
        </div>

        <div className="rounded-2xl bg-white/5 p-6">
          <p className="text-4xl font-extrabold text-red-500">4x4</p>
          <p className="mt-1 text-neutral-400">{t("drive")}</p>
        </div>
      </section>

      {/* MODELS */}
      <section>
        <div className="mb-10 flex items-end justify-between">
          <h2 className="text-4xl font-bold">{t("models")}</h2>

          <a href="/cars" className="text-red-400 hover:text-red-500">
            {t("allCars")} →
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

              <p className="text-neutral-400">
                {t("model1Specs")}
              </p>

              <p className="mt-3 text-2xl font-bold text-red-500">
                {t("from")} $140 000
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

              <p className="text-neutral-400">
                {t("model2Specs")}
              </p>

              <p className="mt-3 text-2xl font-bold text-red-500">
                {t("from")} $200 000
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

              <p className="text-neutral-400">
                {t("model3Specs")}
              </p>

              <p className="mt-3 text-2xl font-bold text-red-500">
                {t("from")} $180 000
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <section>
        <h2 className="mb-10 text-center text-4xl font-bold">
          {t("whyGClass")}
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 p-8 text-center">
            <div className="mb-4 text-5xl">⛰️</div>

            <h3 className="mb-2 text-xl font-semibold">
              {t("offroad")}
            </h3>

            <p className="text-neutral-400">
              {t("offroadDescription")}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 p-8 text-center">
            <div className="mb-4 text-5xl">🔥</div>

            <h3 className="mb-2 text-xl font-semibold">
              {t("power")}
            </h3>

            <p className="text-neutral-400">
              {t("powerDescription")}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 p-8 text-center">
            <div className="mb-4 text-5xl">👑</div>

            <h3 className="mb-2 text-xl font-semibold">
              {t("status")}
            </h3>

            <p className="text-neutral-400">
              {t("statusDescription")}
            </p>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section>
        <h2 className="mb-10 text-center text-4xl font-bold">
          {t("reviews")}
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-white/5 p-6">
            <p className="mb-3 text-yellow-400">★★★★★</p>

            <p className="text-neutral-300">{t("review1")}</p>

            <p className="mt-4 font-semibold">{t("name1")}</p>
          </div>

          <div className="rounded-2xl bg-white/5 p-6">
            <p className="mb-3 text-yellow-400">★★★★★</p>

            <p className="text-neutral-300">{t("review2")}</p>

            <p className="mt-4 font-semibold">{t("name2")}</p>
          </div>

          <div className="rounded-2xl bg-white/5 p-6">
            <p className="mb-3 text-yellow-400">★★★★★</p>

            <p className="text-neutral-300">{t("review3")}</p>

            <p className="mt-4 font-semibold">{t("name3")}</p>
          </div>
        </div>
      </section>

      {/* TEST DRIVE */}
      <section className="rounded-3xl bg-gradient-to-r from-red-600 to-red-500 p-12 text-center">
        <h2 className="mb-3 text-4xl font-extrabold">
          {t("ready")}
        </h2>

        <p className="mb-6 text-red-100">
          {t("bookTestDrive")}
        </p>

        <button className="rounded-full bg-white px-8 py-3 font-semibold text-red-600 transition hover:bg-neutral-100">
          {t("book")}
        </button>
      </section>

      <footer className="border-t border-white/10 pt-8 text-center text-sm text-neutral-500">
        © 2026 AUTO. {t("rights")}
      </footer>
    </div>
  );
};

export default Home;
