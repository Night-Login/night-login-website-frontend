import Image, { type StaticImageData } from "next/image";
import Arif from "@public/assets/images/photos/Arif.jpg";
import Giga from "@public/assets/images/photos/Giga.jpg";
import Zakong from "@public/assets/images/photos/Zakong.jpg";
import GeometricPattern from "@/components/Elements/GeometricPattern";

interface TestimonyItem {
  name: string;
  role: string;
  tag: string;
  testimony: string;
  image: StaticImageData;
}

const TESTIMONIES: TestimonyItem[] = [
  {
    name: "Giga Hidrika Aura A",
    role: "President of Night Login 2024",
    tag: "LEADERSHIP",
    testimony:
      "Night Login menjadi ruang tumbuh paling relevan di DTETI FT UGM untuk mengasah kemampuan teknis sekaligus kolaborasi lintas disiplin dalam menyelesaikan proyek nyata.",
    image: Giga,
  },
  {
    name: "Moh Rizky Arif",
    role: "Head of NCSC 2024",
    tag: "CYBER SECURITY",
    testimony:
      "Melalui ekosistem komunitas yang suportif, anggota tidak hanya belajar teori keamanan siber, tetapi juga terbiasa menerapkan standar industri dalam pengembangan sistem.",
    image: Arif,
  },
  {
    name: "Ahmad Zaki Akmal",
    role: "Vice President of Night Login 2024",
    tag: "COLLABORATION",
    testimony:
      "Sinergi antar enam komunitas membuat setiap solusi digital yang kami bangun selalu terukur, mulai dari riset pengalaman pengguna hingga tahap deployment.",
    image: Zakong,
  },
];

export default function Testimony() {
  return (
    <section className="relative w-full overflow-x-clip bg-neutral-1 border-t border-gray-200/70 pt-20 pb-40 sm:pt-24 sm:pb-48">
      <GeometricPattern className="absolute top-0 right-0 hidden md:block opacity-90" />
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
        {/* Header Editorial Bernomor */}
        <div
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
          data-aos="fade-up">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <span className="rounded-full bg-red px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                04 — TESTIMONIALS
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                ALUMNI &amp; LEADERS
              </span>
            </div>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-dark-2 sm:text-4xl lg:text-[42px] leading-[1.15]">
              Cerita &amp; Pengalaman di{" "}
              <span className="text-red">Night Login.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-gray-600">
            Perspektif dari para penggerak dan alumni komunitas mengenai budaya
            kolaborasi serta standar kualitas karya di Night Login.
          </p>
        </div>

        {/* Grid 3 Kartu Testimoni */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIES.map((item, index) => (
            <div
              key={item.name}
              data-aos="fade-up"
              data-aos-delay={index * 100}>
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-gray-200/90 bg-white p-6 sm:p-7 shadow-xs will-change-transform transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:border-red/30 hover:shadow-xl">
                <div>
                  {/* Quote Icon & Tag */}
                  <div className="flex items-center justify-between">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-red/10 text-red">
                      <svg
                        width="18"
                        height="14"
                        viewBox="0 0 23 17"
                        fill="currentColor"
                        aria-hidden="true">
                        <path d="M5.22755 6.77956C4.97186 6.77956 4.72649 6.81817 4.48227 6.85337C4.56138 6.58991 4.64279 6.32191 4.7735 6.08116C4.90421 5.7314 5.10831 5.42819 5.31125 5.12271C5.48095 4.79225 5.78021 4.56854 6.00035 4.28577C6.23081 4.01095 6.54498 3.82812 6.79379 3.59987C7.03801 3.36139 7.35791 3.24215 7.61245 3.07408C7.87846 2.92305 8.11007 2.75611 8.35773 2.67662L8.97575 2.42452L9.51923 2.2008L8.96313 0L8.27862 0.163527C8.05962 0.218036 7.79247 0.281629 7.48862 0.357715C7.1779 0.414495 6.84653 0.570073 6.47733 0.712024C6.11272 0.87328 5.69077 0.982298 5.29864 1.24122C4.90421 1.48878 4.44902 1.69546 4.04771 2.02705C3.65902 2.36887 3.19007 2.66526 2.8438 3.1002C2.46542 3.50675 2.09164 3.93373 1.80155 4.41977C1.4656 4.8831 1.23743 5.39185 0.996645 5.89492C0.778793 6.39799 0.603365 6.91242 0.460042 7.41209C0.188301 8.41369 0.0667626 9.36533 0.0197525 10.1796C-0.0192314 10.9949 0.00370033 11.6729 0.051857 12.1635C0.0690558 12.3951 0.10116 12.62 0.124092 12.7756L0.152757 12.9663L0.182568 12.9595C0.386501 13.903 0.855963 14.77 1.53665 15.4603C2.21733 16.1506 3.08142 16.6359 4.02895 16.8601C4.97649 17.0843 5.96876 17.0383 6.89097 16.7273C7.81318 16.4163 8.62765 15.853 9.24016 15.1027C9.85267 14.3524 10.2382 13.4457 10.3521 12.4874C10.4661 11.5292 10.3038 10.5586 9.88399 9.68787C9.46422 8.81716 8.80414 8.08194 7.98011 7.56727C7.15607 7.05259 6.20176 6.77949 5.22755 6.77956ZM17.84 6.77956C17.5843 6.77956 17.339 6.81817 17.0947 6.85337C17.1738 6.58991 17.2553 6.32191 17.386 6.08116C17.5167 5.7314 17.7208 5.42819 17.9237 5.12271C18.0934 4.79225 18.3927 4.56854 18.6128 4.28577C18.8433 4.01095 19.1574 3.82812 19.4062 3.59987C19.6505 3.36139 19.9704 3.24215 20.2249 3.07408C20.4909 2.92305 20.7225 2.75611 20.9702 2.67662L21.5882 2.42452L22.1317 2.2008L21.5756 0L20.8911 0.163527C20.6721 0.218036 20.4049 0.281629 20.1011 0.357715C19.7904 0.414495 19.459 0.570073 19.0898 0.712024C18.7263 0.874415 18.3032 0.982298 17.9111 1.24235C17.5167 1.48991 17.0615 1.69659 16.6602 2.02819C16.2715 2.37001 15.8025 2.6664 15.4563 3.1002C15.0779 3.50675 14.7041 3.93373 14.414 4.41977C14.0781 4.8831 13.8499 5.39185 13.6091 5.89492C13.3913 6.39799 13.2158 6.91242 13.0725 7.41209C12.8008 8.41369 12.6792 9.36533 12.6322 10.1796C12.5932 10.9949 12.6162 11.6729 12.6643 12.1635C12.6815 12.3951 12.7136 12.62 12.7366 12.7756L12.7652 12.9663L12.795 12.9595C12.999 13.903 13.4684 14.77 14.1491 15.4603C14.8298 16.1506 15.6939 16.6359 16.6414 16.8601C17.5889 17.0843 18.5812 17.0383 19.5034 16.7273C20.4256 16.4163 21.2401 15.853 21.8526 15.1027C22.4651 14.3524 22.8506 13.4457 22.9646 12.4874C23.0785 11.5292 22.9162 10.5586 22.4965 9.68787C22.0767 8.81716 21.4166 8.08194 20.5926 7.56727C19.7685 7.05259 18.8142 6.77949 17.84 6.77956Z" />
                      </svg>
                    </div>
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-[10px] font-bold tracking-wider text-gray-500">
                      {item.tag}
                    </span>
                  </div>

                  {/* Quote Text */}
                  <p className="mt-5 text-sm sm:text-base leading-relaxed text-gray-600">
                    &ldquo;{item.testimony}&rdquo;
                  </p>
                </div>

                {/* Author Footer */}
                <div className="mt-6 flex items-center gap-3.5 border-t border-gray-100 pt-4">
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-full border-2 border-red/20">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-sm sm:text-base font-bold text-dark-2 group-hover:text-red transition-colors">
                      {item.name}
                    </h3>
                    <p className="truncate text-xs font-medium text-gray-500">
                      {item.role}
                    </p>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
