import Image from "next/image";
import LogoRed from "@public/assets/images/LogoRed.png";
import FindIT2023 from "@public/assets/images/projects/FindIT2023.jpg";
import GigaPhoto from "@public/assets/images/photos/Giga.jpg";

export default function HeroShowcase() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[540px] px-2 py-4 sm:px-4 lg:max-w-none">
      {/* Subtle tilted backdrop panel */}
      <div
        data-aos="zoom-in"
        data-aos-delay="100"
        className="pointer-events-none absolute inset-4">
        <div className="h-full w-full -rotate-6 rounded-3xl bg-linear-to-br from-gray-200/70 via-white to-red/5 border border-gray-200/80 shadow-xs" />
      </div>

      {/* Collage grid */}
      <div className="relative grid grid-cols-2 gap-3 sm:gap-5 items-center">
        {/* Card 1 (Kiri Atas): Mini Web Project Preview */}
        <div data-aos="fade-up" data-aos-delay="150">
          <div className="rounded-2xl bg-white p-3 sm:p-4 shadow-lg border border-gray-200/80 -rotate-3 will-change-transform transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-0 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-2xl hover:border-red/30">
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-red" />
                <span className="size-2 rounded-full bg-yellow-500" />
                <span className="size-2 rounded-full bg-green-500" />
              </div>
              <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-500">
                WEB DEV
              </span>
            </div>

            <div className="relative h-24 sm:h-28 w-full overflow-hidden rounded-xl bg-gray-100">
              <Image
                src={FindIT2023}
                alt="Find IT! 2023 web preview"
                fill
                sizes="(max-width: 640px) 42vw, 240px"
                className="object-cover transition-transform duration-500 ease-out hover:scale-105"
                loading="eager"
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-2">
              <div>
                <p className="text-xs sm:text-sm font-bold text-dark-2 leading-tight">
                  Find IT! Portal
                </p>
                <p className="text-[10px] sm:text-xs text-gray-500">
                  Next.js • Tailwind CSS
                </p>
              </div>
              <span className="rounded-md bg-red/10 px-2 py-1 text-[10px] font-semibold text-red">
                LIVE
              </span>
            </div>
          </div>
        </div>

        {/* Card 2 (Kanan Atas): Data Analysis & Security Metrics */}
        <div data-aos="fade-up" data-aos-delay="250">
          <div className="rounded-2xl bg-dark-2 p-3.5 sm:p-4 text-white shadow-xl border border-dark-1 rotate-3 translate-y-2 sm:translate-y-4 will-change-transform transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-0 hover:translate-y-0 hover:scale-[1.03] hover:shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red/20 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                <span className="size-1.5 rounded-full bg-red" />
                DATA &amp; SEC
              </span>
              <span className="text-[11px] font-medium text-gray-400">
                2026
              </span>
            </div>

            <p className="text-[11px] text-gray-400">
              Model Accuracy &amp; Uptime
            </p>
            <p className="text-xl sm:text-2xl font-bold tracking-tight mt-0.5">
              98.4%{" "}
              <span className="text-xs font-medium text-green-500">+4.2%</span>
            </p>

            {/* Mini bar chart */}
            <div className="mt-3 flex items-end gap-1.5 h-12 sm:h-14">
              <div className="w-full rounded-t bg-white/15 h-[45%]" />
              <div className="w-full rounded-t bg-white/20 h-[65%]" />
              <div className="w-full rounded-t bg-white/30 h-[55%]" />
              <div className="w-full rounded-t bg-red/70 h-[80%]" />
              <div className="w-full rounded-t bg-red h-[95%]" />
            </div>

            <div className="mt-3 flex items-center justify-between text-[10px] text-gray-400 border-t border-white/10 pt-2">
              <span>Sentiment &amp; Trend</span>
              <span className="text-white font-semibold">NDSC • NCSC</span>
            </div>
          </div>
        </div>

        {/* Card 3 (Kiri Bawah): Talent Pool Card Preview */}
        <div data-aos="fade-up" data-aos-delay="350">
          <div className="rounded-2xl bg-white p-3 sm:p-4 shadow-lg border border-gray-200/80 rotate-2 -translate-y-1 will-change-transform transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-0 hover:-translate-y-2.5 hover:scale-[1.03] hover:shadow-2xl hover:border-red/30">
            <div className="flex items-center gap-2.5">
              <div className="relative size-10 sm:size-11 shrink-0 overflow-hidden rounded-full border-2 border-red/20">
                <Image
                  src={GigaPhoto}
                  alt="Talent Pool profile preview"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs sm:text-sm font-bold text-dark-2">
                  Talent Pool
                </p>
                <p className="truncate text-[10px] sm:text-xs text-red font-medium">
                  Full Stack &amp; AI/ML
                </p>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-medium text-blue-800">
                Next.js
              </span>
              <span className="rounded-full bg-purple-100 px-2 py-0.5 text-[10px] font-medium text-purple-800">
                Node.js
              </span>
              <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-[10px] font-medium text-yellow-800">
                PyTorch
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-2 text-[10px] text-gray-500">
              <span>NL Certified</span>
              <span className="font-semibold text-dark-1">DTETI UGM</span>
            </div>
          </div>
        </div>

        {/* Card 4 (Kanan Bawah): UI/UX & Brand System Mini Card */}
        <div data-aos="fade-up" data-aos-delay="450">
          <div className="rounded-2xl bg-white p-3 sm:p-4 shadow-lg border border-gray-200/80 -rotate-2 translate-y-1 sm:translate-y-3 will-change-transform transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-0 hover:translate-y-0 hover:scale-[1.03] hover:shadow-2xl hover:border-red/30">
            <div className="flex items-center gap-2 mb-2.5">
              <Image
                src={LogoRed}
                alt="Night Login"
                className="w-5 h-auto shrink-0"
              />
              <span className="text-[11px] font-bold text-dark-2 truncate">
                Design &amp; Solutions
              </span>
            </div>

            {/* Color palette strip */}
            <div className="grid grid-cols-4 gap-1 h-7 rounded-lg overflow-hidden">
              <div className="bg-red" />
              <div className="bg-dark-2" />
              <div className="bg-dark-1" />
              <div className="bg-gray-200" />
            </div>

            <div className="mt-2.5 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-dark-2">
                  UI/UX &amp; Apps
                </p>
                <p className="text-[10px] text-gray-500">NHCI • NADC</p>
              </div>
              <span className="rounded-lg bg-dark-2 px-2 py-1 text-[10px] font-semibold text-white">
                Aa
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
