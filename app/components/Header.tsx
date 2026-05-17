"use client";

import Image from "next/image";
import { useState } from "react";
import { Container } from "./Container";

type NavLink = {
  href: string;
  label: string;
  active?: boolean;
};

const navLinks: NavLink[] = [
  { href: "#home", label: "خانه" },
  { href: "#services", label: "طراحی سایت" },
  { href: "#home", label: "کمپین‌های بازاریابی و تبلیغاتی", active: true },
  { href: "#services", label: "اتوماسیون و بازاریابی" },
  { href: "#services", label: "تولید محتوا" },
  { href: "#about", label: "سئو" },
  { href: "#contact", label: "تماس با ما" },
];

function LogoPill({ className = "" }: { className?: string }) {
  return (
    <a
      href="#home"
      className={`inline-flex items-center justify-center bg-[#ededed] text-[13px] font-medium text-[#5a5a5a] transition hover:bg-[#e4e4e4] sm:text-[14px] ${className}`}
    >
      logo
    </a>
  );
}

function IconButton({
  label,
  onClick,
  children,
  variant = "bordered",
  className = "",
}: {
  label: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "bordered" | "plain";
  className?: string;
}) {
  const variantClass =
    variant === "bordered"
      ? "rounded-lg border border-[#eeeeee] bg-white hover:border-[#dddddd] hover:bg-[#fafafa]"
      : "rounded-lg bg-transparent hover:bg-[#f5f5f5]";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`flex size-9 shrink-0 items-center justify-center text-[#333333] transition sm:size-10 ${variantClass} ${className}`}
    >
      {children}
    </button>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#f0f0f0] bg-white">
      <Container className="py-3.5 sm:py-4">
        <div className="flex items-center justify-between lg:hidden">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <IconButton
              label={menuOpen ? "بستن منو" : "باز کردن منو"}
              variant="plain"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-5 h-5 text-gray-500 cursor-pointer hover:text-gray-700"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>

              ) : (
                <Image src="/menu.png" alt="" width={22} height={22} className="size-[22px] object-contain" aria-hidden />
              )}
            </IconButton>
            <LogoPill className="rounded-lg px-4 py-1.5 sm:px-5 sm:py-2" />
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <IconButton label="جستجو" variant="plain">
              <Image
                src="/search-normal.png"
                alt=""
                width={22}
                height={22}
                className="size-[22px] object-contain"
                aria-hidden
              />
            </IconButton>
            <IconButton label="حساب کاربری" variant="plain">
              <Image
                src="/profile-circle.png"
                alt=""
                width={22}
                height={22}
                className="size-[22px] brightness-0 object-contain"
                aria-hidden
              />
            </IconButton>
          </div>
        </div>

        <div className="hidden grid-cols-[1fr_auto_1fr] items-center gap-3 lg:grid">
          <div className="flex justify-start">
            <LogoPill className="rounded-full px-6 py-2 sm:px-7 sm:py-2.5" />
          </div>

          <nav className="flex items-center justify-center gap-5 lg:gap-6 xl:gap-8" aria-label="منوی اصلی">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`whitespace-nowrap text-[14px] leading-snug transition hover:text-[#141414] sm:text-[15px] ${link.active === true
                  ? "font-bold text-[#141414]"
                  : "font-normal text-[#a0a0a0]"
                  }`}
                aria-current={link.active === true ? "page" : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-2 sm:gap-2.5">
            <IconButton label="جستجو" variant="bordered">
              <Image
                src="/search-normal.png"
                alt=""
                width={22}
                height={22}
                className="size-[22px] object-contain"
                aria-hidden
              />
            </IconButton>
            <IconButton label="حساب کاربری" variant="bordered">
              <Image
                src="/profile-circle.png"
                alt=""
                width={22}
                height={22}
                className="size-[22px] brightness-0 object-contain"
                aria-hidden
              />
            </IconButton>
          </div>
        </div>

        {menuOpen ? (
          <nav
            className="mt-4 flex flex-col gap-0.5 border-t border-[#f0f0f0] pt-4 lg:hidden"
            aria-label="منوی موبایل"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`rounded-lg px-3 py-2.5 text-[15px] transition hover:bg-[#fafafa] ${link.active ? "font-bold text-[#141414]" : "font-normal text-[#a0a0a0]"
                  }`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        ) : null}
      </Container>
    </header>
  );
}

function SearchIcon() {
  return (
    <svg className="size-[20px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-5.2-5.2M11 18a7 7 0 100-14 7 7 0 000 14z"
      />
    </svg>
  );
}