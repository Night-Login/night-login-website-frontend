import Image from "next/image";
import Link from "next/link";
import LogoRed from "@public/assets/images/LogoRed.png";
import AboutUsDeco from "@public/assets/images/AboutUsDeco.svg";
import BgDeco from "@public/assets/images/BgDeco.svg";
import DecoIntroBot from "@public/assets/images/DecoIntroBot.svg";
import Button from "@/components/Elements/Button";

const BRIEF_HIGHLIGHTS = [
  { metric: "6", label: "Komunitas Spesialisasi" },
  { metric: "BSO", label: "Resmi DTETI FT UGM" },
  { metric: "100%", label: "Project & Talent Driven" },
];

export default function Intro({
  isCompleteVersion,
}: {
  isCompleteVersion: boolean;
}) {
  // Jika dipanggil dari halaman /about (isCompleteVersion = true), tampilkan versi asli tanpa perubahan
  if (isCompleteVersion) {
    return (
      <main className="min-h-screen relative bg-neutral-1 z-0 grid place-items-center overflow-hidden py-[150px]">
        <div
          className="flex flex-col sm:flex-row justify-center items-center gap-[30px] lg:gap-[64px] relative z-1"
          data-aos="fade-up">
          <div className="overflow-visible! flex justify-center items-center">
            <Image src={BgDeco} alt="BgDeco" className="absolute" />
            <Image
              src={LogoRed}
              alt="Logo"
              className="w-[200px] xl:w-[300px] relative"
            />
          </div>
          <div className="px-[5%]">
            <div className="flex items-end justify-start">
              <Image
                src={AboutUsDeco}
                alt="Deco"
                className="w-[80px] sm:w-[100px]"
              />
              <div className="text-[20px] grid place-items-center h-[30.7px] sm:h-[38.5px] font-bold text-white bg-red px-[50px] sm:px-[80px] rounded-bl-[25px] rounded-tr-[25px] ml-[-25px]">
                ABOUT US
              </div>
            </div>
            <h1 className="mt-2 font-bold text-[45px] md:text-[64px] text-dark-2 leading-[100%]">
              WHO ARE WE?
            </h1>
            <p className="font-medium text-justify max-w-[680px] mt-1">
              Night Login merupakan Badan Semi Otonom (BSO) di DTETI FT UGM yang
              bergerak di bidang teknologi informasi. BSO ini merupakan wadah
              bagi mahasiswa DTETI yang memiliki minat di bidang IT untuk
              mengembangkan kemampuan, kreativitas, inovasi, dan memperluas
              wawasan terkait bidang-bidang IT.
            </p>

            <div className="mt-6">
              <h2 className="font-bold text-[24px] text-dark-2">VISI</h2>
              <p className="font-medium text-justify max-w-[680px] mt-1">
                Menjadi wadah pengembangan kemampuan, kreativitas, dan inovasi
                mahasiswa DTETI FT UGM di bidang teknologi informasi.
              </p>
              <h2 className="font-bold text-[24px] text-dark-2 mt-4">MISI</h2>
              <ul className="font-medium text-justify mt-1 list-disc list-inside max-w-[680px]">
                <li>
                  Menyelenggarakan kegiatan yang berhubungan dengan teknologi
                  informasi.
                </li>
                <li>
                  Membantu mahasiswa DTETI FT UGM dalam mengembangkan kemampuan
                  di bidang teknologi informasi.
                </li>
                <li>
                  Menjadi wadah bagi mahasiswa DTETI FT UGM untuk mengembangkan
                  kreativitas dan inovasi di bidang teknologi informasi.
                </li>
                <li>
                  Membantu mahasiswa DTETI FT UGM dalam memperluas wawasan
                  terkait bidang teknologi informasi.
                </li>
              </ul>
            </div>
          </div>
        </div>
        <Image
          src={DecoIntroBot}
          alt="Deco"
          className="absolute bottom-0 right-0 w-[150px] md:w-[200px]"
          data-aos="fade-up"
          data-aos-offset="-100"
          data-aos-delay="400"
        />
      </main>
    );
  }

  // Jika dipanggil dari halaman Home (isCompleteVersion = false), tampilkan versi brief baru
  return (
    <section className="relative w-full overflow-x-clip bg-white border-y border-gray-200/70 z-0 py-20 sm:py-24">
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Kolom Kiri: Visual Logo & Dekorasi */}
          <div
            className="lg:col-span-5 flex justify-center"
            data-aos="fade-right">
            <div className="relative flex w-full max-w-[360px] sm:max-w-[400px] aspect-square items-center justify-center rounded-3xl border border-gray-200/80 bg-neutral-1 p-8 shadow-md">
              <Image
                src={BgDeco}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-contain opacity-80 p-4 select-none"
              />
              <Image
                src={AboutUsDeco}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 -left-4 w-20 sm:w-24 select-none"
              />
              <Image
                src={LogoRed}
                alt="Logo Night Login"
                className="relative z-10 w-[170px] sm:w-[210px] h-auto drop-shadow-sm transition-transform duration-300 hover:scale-105"
              />
            </div>
          </div>

          {/* Kolom Kanan: Editorial Brief */}
          <div className="lg:col-span-7" data-aos="fade-left">
            <div className="inline-flex items-center gap-2.5">
              <span className="rounded-full bg-red px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                01 — ABOUT US
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                WHO ARE WE?
              </span>
            </div>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-dark-2 sm:text-4xl lg:text-[42px] leading-[1.15]">
              Wadah Kolaborasi &amp; Inovasi IT Mahasiswa{" "}
              <span className="text-red">DTETI FT UGM.</span>
            </h2>

            <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-gray-600">
              <strong className="font-semibold text-dark-2">Night Login</strong>{" "}
              merupakan Badan Semi Otonom (BSO) di DTETI FT UGM yang
              mempertemukan mahasiswa dengan minat teknologi informasi untuk
              mengembangkan kemampuan, kreativitas, dan solusi digital nyata.
            </p>

            {/* 3 Highlight Strip */}
            <div className="mt-7 grid grid-cols-3 gap-3 sm:gap-4 max-w-xl">
              {BRIEF_HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-gray-200/90 bg-neutral-1 px-3.5 py-3 sm:px-4 sm:py-3.5">
                  <p className="text-lg sm:text-2xl font-extrabold text-red">
                    {item.metric}
                  </p>
                  <p className="mt-0.5 text-[11px] sm:text-xs font-medium text-gray-600 leading-snug">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 rounded-xl bg-dark-2 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-red">
                <span>Kenali Lebih Dekat</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Dekorasi sudut kanan bawah */}
      <Image
        src={DecoIntroBot}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[130px] md:w-[180px] opacity-90 select-none"
        data-aos="fade-up"
        data-aos-offset="-100"
        data-aos-delay="300"
      />
    </section>
  );
}
