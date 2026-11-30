
import { useTranslations } from "next-intl";
import React from "react";

const Cars = () => {
  const t = useTranslations("CarsPage");

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-5xl font-extrabold">
          {t("title")}{" "}
          <span className="text-red-500">G-Class</span>
        </h1>

        <p className="mt-3 text-neutral-400">
          {t("description")}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="group overflow-hidden rounded-2xl bg-white/5 transition hover:-translate-y-1 hover:bg-white/10">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoBChGvk_13YnGAeO6FbNZWeLCJ6VsS5jLwfcsAA-OxARgz7OqgG5a26Ra&s=10"
            alt="G 450 d"
            className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
          />

          <div className="p-5">
            <h2 className="text-xl font-semibold">
              G 450 d
            </h2>

            <p className="text-neutral-400">
              {t("diesel")}
            </p>

            <div className="mt-4 flex items-center justify-between">
              <p className="text-2xl font-bold text-red-500">
                {t("from")} $140 000
              </p>

              <button className="rounded-full bg-red-500 px-5 py-2 text-sm font-semibold hover:bg-red-600">
                {t("select")}
              </button>
            </div>
          </div>
        </div>

        <div className="group overflow-hidden rounded-2xl bg-white/5 transition hover:-translate-y-1 hover:bg-white/10">
          <img
            src="https://di-uploads-pod7.dealerinspire.com/mercedesbenzofflagstaff/uploads/2025/03/baby-g-wagen-for-sale.png"
            alt="G 63 AMG"
            className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
          />

          <div className="p-5">
            <h2 className="text-xl font-semibold">
              G 63 AMG
            </h2>

            <p className="text-neutral-400">
              {t("amg")}
            </p>

            <div className="mt-4 flex items-center justify-between">
              <p className="text-2xl font-bold text-red-500">
                {t("from")} $200 000
              </p>

              <button className="rounded-full bg-red-500 px-5 py-2 text-sm font-semibold hover:bg-red-600">
                {t("select")}
              </button>
            </div>
          </div>
        </div>

        <div className="group overflow-hidden rounded-2xl bg-white/5 transition hover:-translate-y-1 hover:bg-white/10">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSslUUU34NqSgYaWR6azalcg6tfT-ETwKpRZSiE3vD8nNBy4pG33xt29sgY&s=10"
            alt="G 580 EQ"
            className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
          />

          <div className="p-5">
            <h2 className="text-xl font-semibold">
              G 580 EQ
            </h2>

            <p className="text-neutral-400">
              {t("electric")}
            </p>

            <div className="mt-4 flex items-center justify-between">
              <p className="text-2xl font-bold text-red-500">
                {t("from")} $180 000
              </p>

              <button className="rounded-full bg-red-500 px-5 py-2 text-sm font-semibold hover:bg-red-600">
                {t("select")}
              </button>
            </div>
          </div>
        </div>
      </div>

      <section className="rounded-3xl border border-white/10 p-8">
        <h2 className="mb-6 text-2xl font-bold">
          {t("comparison")}
        </h2>

        <div className="grid grid-cols-4 gap-4 text-center text-sm">
          <div className="text-neutral-500"></div>

          <div className="font-semibold">G 450 d</div>
          <div className="font-semibold">G 63 AMG</div>
          <div className="font-semibold">G 580 EQ</div>

          <div className="text-left text-neutral-400">
            {t("power")}
          </div>

          <div>367 {t("hp")}</div>
          <div>585 {t("hp")}</div>
          <div>587 {t("hp")}</div>

          <div className="text-left text-neutral-400">
            {t("acceleration")}
          </div>

          <div>6.4 {t("seconds")}</div>
          <div>4.5 {t("seconds")}</div>
          <div>4.7 {t("seconds")}</div>

          <div className="text-left text-neutral-400">
            {t("drive")}
          </div>

          <div>4x4</div>
          <div>4x4</div>
          <div>4x4</div>
        </div>
      </section>
    </div>
  );
};

export default Cars;
