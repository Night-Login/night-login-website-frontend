import Image from "next/image";
import Link from "next/link";
import Logo from "@public/assets/images/Logo.svg";
import Instagram from "@public/assets/images/icons/Instagram.svg";
import Line from "@public/assets/images/icons/Line.svg";
import Linkedin from "@public/assets/images/icons/LinkedIn.svg";
import FooterRight from "@public/assets/images/FooterRight.svg";
import FooterLeft from "@public/assets/images/FooterLeft.svg";
import FooterMobile from "@public/assets/images/FooterMobile.svg";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Talent Pool", href: "/talent-pool" },
  { label: "Wallpapers", href: "/wallpapers" },
  { label: "Request Project", href: "/dashboard/request" },
];

const COMMUNITIES = ["NWDC", "NCSC", "NADC", "NDSC", "NHCI", "NGDC"];

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://instagram.com/nightlogin",
    icon: Instagram,
  },
  {
    name: "LinkedIn",
    href: "https://id.linkedin.com/company/night-login",
    icon: Linkedin,
  },
  {
    name: "LINE",
    href: "https://line.me/R/ti/p/catwaves",
    icon: Line,
  },
];

export default function Footer() {
  return (
    <footer className="relative w-full">
      {/* Dekorasi Geometris Atas Khas Night Login */}
      <Image
        src={FooterRight}
        className="pointer-events-none absolute bottom-[calc(100%-1px)] right-0 hidden sm:block select-none"
        alt=""
        aria-hidden="true"
      />
      <Image
        src={FooterLeft}
        className="pointer-events-none absolute bottom-[calc(100%-1px)] left-0 hidden sm:block select-none"
        alt=""
        aria-hidden="true"
      />
      <Image
        src={FooterMobile}
        className="pointer-events-none absolute bottom-[calc(100%-2px)] w-full sm:hidden select-none"
        alt=""
        aria-hidden="true"
      />

      {/* Main Footer Content */}
      <div className="bg-dark-2 text-white pt-14 pb-12 sm:pt-16 sm:pb-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-12">
            {/* Kolom 1: Brand, Deskripsi & Social Media */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3.5">
                <Image
                  src={Logo}
                  alt="Logo Night Login"
                  className="w-12 sm:w-14 h-auto shrink-0"
                />
                <div>
                  <p className="text-lg sm:text-xl font-extrabold tracking-tight text-white leading-tight">
                    NIGHT LOGIN
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-widest text-red">
                    DTETI FT UGM
                  </p>
                </div>
              </div>

              <p className="mt-4 max-w-sm text-xs sm:text-sm leading-relaxed text-gray-300">
                Badan Semi Otonom (BSO) di Departemen Teknik Elektro dan
                Teknologi Informasi FT UGM yang bergerak di bidang pengembangan
                teknologi informasi dan solusi digital.
              </p>

              {/* Social Icons */}
              <div className="mt-6 flex items-center gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-dark-1 transition-all duration-200 hover:-translate-y-0.5 hover:border-red hover:bg-red">
                    <Image
                      src={social.icon}
                      alt={social.name}
                      className="w-4.5 h-auto"
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Kolom 2: Navigasi Cepat */}
            <div className="md:col-span-3">
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-red">
                NAVIGASI
              </h2>
              <ul className="mt-4 space-y-2.5">
                {QUICK_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-xs sm:text-sm font-medium text-gray-300 transition hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Kolom 3: Ekosistem Komunitas & Lokasi */}
            <div className="md:col-span-4">
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-red">
                6 KOMUNITAS IT
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {COMMUNITIES.map((abbr) => (
                  <span
                    key={abbr}
                    className="rounded-lg border border-white/10 bg-dark-1 px-3 py-1 text-xs font-semibold tracking-wider text-gray-200">
                    {abbr}
                  </span>
                ))}
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  SEKRETARIAT
                </p>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-gray-300">
                  Departemen Teknik Elektro dan Teknologi Informasi, Fakultas
                  Teknik UGM, Jl. Grafika No. 2, Yogyakarta 55281
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="bg-red px-4 py-2.5 text-center text-xs font-medium text-white">
        &copy; 2026 Night Login DTETI FT UGM. All rights reserved.
      </div>
    </footer>
  );
}
