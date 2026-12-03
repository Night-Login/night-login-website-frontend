"use client";

import Image from "next/image";
import Link from "next/link";
import Logo from "@public/assets/images/Logo-White.png";
import { useState } from "react";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", title: "Home" },
  { href: "/about", title: "About Us" },
  { href: "/projects", title: "Projects" },
  { href: "/talent-pool", title: "Talent Pool" },
  { href: "/wallpapers", title: "Wallpapers" },
];

export default function Navbar() {
  const pathname = usePathname();
  return <NavbarContent key={pathname} pathname={pathname} />;
}

function NavbarContent({ pathname }: { pathname: string }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-dark-2/95 font-poppins text-neutral-1 backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-18 sm:h-20 max-w-7xl items-center justify-between px-5 sm:px-10 lg:px-14">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 transition-opacity hover:opacity-90">
          <Image
            src={Logo}
            alt="Logo Night Login"
            className="w-10 sm:w-12 h-auto"
            priority
          />
          <div className="hidden lg:block leading-tight">
            <span className="block text-sm font-extrabold tracking-wide text-white">
              NIGHT LOGIN
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-red">
              DTETI FT UGM
            </span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 lg:gap-10">
          {NAV_ITEMS.map((item) => (
            <MenuLink
              key={item.href}
              href={item.href}
              active={pathname === item.href}
              title={item.title}
            />
          ))}

          <Link
            href="/requests/login"
            className="inline-flex items-center gap-2 rounded-full bg-red px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-rose-700 hover:shadow-md">
            <span>Request</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="relative z-50 flex h-8 w-8 flex-col items-end justify-center gap-1.5 md:hidden">
          <span
            className={`h-[2.5px] rounded-full bg-white transition-all duration-200 ${
              isMenuOpen ? "w-0 opacity-0" : "w-7 opacity-100"
            }`}
          />
          <span
            className={`h-[2.5px] w-7 rounded-full transition-all duration-200 ${
              isMenuOpen ? "translate-y-[4px] rotate-45 bg-red" : "bg-white"
            }`}
          />
          <span
            className={`h-[2.5px] w-7 rounded-full transition-all duration-200 ${
              isMenuOpen ? "-translate-y-[4px] -rotate-45 bg-red" : "bg-white"
            }`}
          />
        </button>
      </nav>

      {/* Mobile Backdrop */}
      {isMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 top-18 z-30 bg-black/60 backdrop-blur-xs md:hidden"
        />
      )}

      {/* Mobile Drawer */}
      <div
        id="mobile-navigation"
        className={`fixed top-18 right-0 z-40 h-[calc(100vh-4.5rem)] w-72 border-l border-white/10 bg-dark-2 px-7 py-8 shadow-2xl transition-transform duration-300 ease-out md:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}>
        <div className="flex flex-col gap-5">
          {NAV_ITEMS.map((item) => (
            <MenuLink
              key={item.href}
              href={item.href}
              active={pathname === item.href}
              title={item.title}
              onClick={() => setIsMenuOpen(false)}
            />
          ))}

          <div className="mt-3 border-t border-white/10 pt-5">
            <Link
              href="/requests/login"
              onClick={() => setIsMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-red px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-rose-700">
              <span>Request Project</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

interface MenuLinkProps {
  href: string;
  active: boolean;
  title: string;
  onClick?: () => void;
}

function MenuLink({ href, active, title, onClick }: MenuLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group relative w-fit py-1 text-sm font-semibold transition-colors ${
        active ? "text-white" : "text-gray-300 hover:text-white"
      }`}>
      {title}
      <span
        className={`absolute bottom-0 left-0 h-[2.5px] w-full origin-left rounded-full bg-red transition-transform duration-300 ${
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        }`}
      />
    </Link>
  );
}
