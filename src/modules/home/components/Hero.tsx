import Image from "next/image";
import Link from "next/link";
import HeroShowcase from "@/modules/home/components/HeroShowcase";
import { HERO_COMMUNITIES } from "@/modules/home/data/communities";

export default function Hero() {
  return (
    <section className="relative w-full overflow-x-clip bg-neutral-1 pt-22 pb-12 sm:pt-24 sm:pb-16 lg:pt-24 lg:pb-16">
      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-red/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Kolom Kiri: Konten Teks, CTA & Community Strip */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <span
              data-aos="fade-down"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-gray-500">
              <span className="h-1.5 w-1.5 rounded-full bg-red" />
              NIGHT LOGIN
            </span>
            <h1
              data-aos="fade-up"
              data-aos-delay="100"
              className="mt-3 text-4xl font-extrabold tracking-tight text-dark-2 sm:text-5xl xl:text-[54px] leading-[1.12]">
              Are You Ready to <span className="text-red">Log The Night</span>{" "}
              Away?
            </h1>
            <p
              data-aos="fade-up"
              data-aos-delay="200"
              className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-gray-600">
              Night Login merupakan wadah kolaborasi dan solusi IT untuk{" "}
              <strong className="font-semibold text-dark-2">
                Pengembangan Software
              </strong>
              ,{" "}
              <strong className="font-semibold text-dark-2">
                Data Science
              </strong>
              ,{" "}
              <strong className="font-semibold text-dark-2">
                Cyber Security
              </strong>
              , dan{" "}
              <strong className="font-semibold text-dark-2">
                UI/UX Design
              </strong>
              .
            </p>
            {/* CTA Buttons */}
            <div
              data-aos="fade-up"
              data-aos-delay="300"
              className="mt-6 flex flex-wrap items-center gap-4 sm:gap-6">
              <Link
                href="/dashboard/request"
                className="inline-flex items-center justify-center rounded-xl bg-dark-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-md transition hover:bg-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red">
                Request Project
              </Link>

              <Link
                href="/projects"
                className="group inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-red transition hover:text-dark-2">
                <span>Lihat Portfolio</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                  &gt;
                </span>
              </Link>
            </div>

            {/* Konten Bawah Kiri: Logo Komunitas dengan Hover Tooltip */}
            <div
              data-aos="fade-up"
              data-aos-delay="400"
              className="mt-8 w-full border-t border-gray-200/80 pt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-400">
                OUR COMMUNITIES
              </p>

              <div className="mt-3.5 flex flex-wrap items-center gap-3.5 sm:gap-4">
                {HERO_COMMUNITIES.map((community, index) => {
                  const isFirst = index === 0;
                  return (
                    <div
                      key={community.id}
                      className="group relative flex flex-col items-center">
                      {/* Tooltip muncul hanya saat hover */}
                      <span
                        role="tooltip"
                        className={`pointer-events-none absolute -top-9 z-20 translate-y-1 whitespace-nowrap rounded-lg bg-dark-2 px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 shadow-md transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 ${
                          isFirst ? "left-0" : "left-1/2 -translate-x-1/2"
                        }`}>
                        {community.name}
                        <span
                          className={`absolute -bottom-1 border-4 border-transparent border-t-dark-2 ${
                            isFirst ? "left-4" : "left-1/2 -translate-x-1/2"
                          }`}
                        />
                      </span>

                      <div className="cursor-pointer transition-transform duration-200 group-hover:-translate-y-1">
                        <Image
                          src={community.logo}
                          alt={community.name}
                          className="size-9 sm:size-10 rounded-xl shadow-xs"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Kolase Kartu UI Miring */}
          <div className="lg:col-span-6">
            <HeroShowcase />
          </div>
        </div>
      </div>
    </section>
  );
}
