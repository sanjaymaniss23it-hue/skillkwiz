"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 left-0 right-0 z-50 w-full bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 py-2.5">
          {/* Logo & Brand Specs */}
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 shrink-0 group focus:outline-none"
            onClick={() => setIsMenuOpen(false)}
          >
            <div className="relative h-10 w-10 sm:h-12 sm:w-12 lg:h-14 lg:w-14 shrink-0 flex items-center justify-center opacity-100">
              <Image
                src="/images/logo.png"
                alt="SkillKwiz Logo"
                width={56}
                height={56}
                priority
                className="h-full w-full object-contain opacity-100"
              />
            </div>

            <div className="flex flex-col leading-none min-w-0">
              <span className="brand-wordmark font-bold tracking-tight leading-none text-[24px] sm:text-[30px] lg:text-[36px] text-[#69226F]">
                SkillKwiz
              </span>
              <span className="brand-tagline leading-tight text-[13px] sm:text-[18px] lg:text-[23.5px] text-black whitespace-nowrap mt-0.5">
                How much do you know?
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center gap-1 lg:gap-2 shrink-0"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative group px-3 lg:px-4 py-2 text-sm lg:text-base font-medium transition-colors ${isActive
                      ? "text-[#69226F] font-semibold"
                      : "text-gray-800 hover:text-[#69226F]"
                    }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-3 right-3 bottom-0 h-0.5 bg-gradient-to-r from-[#ff9d00] via-[#f73c5c] to-[#2a8bea] transition-transform duration-300 origin-left ${isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                      }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-[#69226F] hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#2a8bea] shrink-0"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Exact brand accent color strip (100% opacity) */}
      <div className="grid grid-cols-4 h-[3px] w-full" aria-hidden="true">
        <span className="bg-[#ff9d00] opacity-100" />
        <span className="bg-[#48caed] opacity-100" />
        <span className="bg-[#f73c5c] opacity-100" />
        <span className="bg-[#2a8bea] opacity-100" />
      </div>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <nav
          className="md:hidden w-full bg-white border-b border-gray-200 shadow-lg"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col px-4 py-3 space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-md px-4 py-2.5 text-base font-medium transition-colors ${isActive
                      ? "bg-[#69226F]/10 text-[#69226F] font-semibold"
                      : "text-gray-800 hover:bg-gray-100 hover:text-[#69226F]"
                    }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

