import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

export interface Props {
  image: StaticImageData;
  title: string;
  description: string;
  link?: string;
  tag?: string;
}

export default function ProjectCard({
  image,
  title,
  description,
  link = "/projects",
  tag,
}: Props) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200/90 bg-white shadow-xs will-change-transform transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:border-red/30 hover:shadow-xl">
      {/* Thumbnail Preview */}
      <div className="relative aspect-16/10 w-full shrink-0 overflow-hidden bg-gray-100">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        {tag && (
          <span className="absolute top-3.5 left-3.5 rounded-full bg-dark-2/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-xs">
            {tag}
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-dark-2 transition-colors group-hover:text-red">
            {title}
          </h3>
          <p className="mt-2 line-clamp-3 text-xs sm:text-sm leading-relaxed text-gray-600">
            {description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
          <Link
            href={link}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-red transition hover:text-dark-2">
            <span>Detail Karya</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1">
              &rarr;
            </span>
          </Link>
          <span className="text-[11px] font-medium text-gray-400">
            Night Login
          </span>
        </div>
      </div>
    </article>
  );
}
