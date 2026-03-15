"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";

const NAV_LINKS = [
  { label: "Home", labelAr: "الرئيسية", href: "/" },
  { label: "Map", labelAr: "الخريطة", href: "/map" },
  {
    label: "Categories",
    labelAr: "الفئات",
    href: "#",
    children: [
      { label: "Population", labelAr: "السكان", href: "/category/population" },
      { label: "Economy", labelAr: "الاقتصاد", href: "/category/economy" },
      { label: "Education", labelAr: "التعليم", href: "/category/education" },
      { label: "Healthcare", labelAr: "الصحة", href: "/category/health" },
      { label: "Housing", labelAr: "الإسكان", href: "/category/housing" },
      { label: "Transportation", labelAr: "النقل", href: "/category/transportation" },
      { label: "Energy", labelAr: "الطاقة", href: "/category/energy" },
      { label: "Banking", labelAr: "البنوك", href: "/category/banking" },
      { label: "Real Estate", labelAr: "العقارات", href: "/category/real-estate" },
      { label: "Tourism", labelAr: "السياحة", href: "/category/tourism" },
      { label: "View All 34...", labelAr: "عرض الكل 34...", href: "/#categories" },
    ],
  },
  { label: "Compare", labelAr: "مقارنة", href: "/compare" },
  { label: "About", labelAr: "حول", href: "/about" },
];

function HamburgerIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export default function Navbar({ locale = "en" }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const isArabic = locale === "ar";

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  const toggleLocaleHref =
    pathname.replace(/^\/(en|ar)/, isArabic ? "/en" : "/ar") ||
    (isArabic ? "/en" : "/ar");

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1 text-xl font-bold">
          <span className="text-[#007A3D]">Kuwait</span>
          <span className="text-[#CE1126]">Data</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            if (link.children) {
              return (
                <div key={link.label} className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
                  >
                    {isArabic ? link.labelAr : link.label}
                    <ChevronDownIcon />
                  </button>
                  {dropdownOpen && (
                    <div className="absolute left-0 top-full mt-1 w-80 rounded-lg border border-gray-200 bg-white py-2 shadow-lg">
                      <div className="grid grid-cols-2 gap-0">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block px-4 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-100 hover:text-[#007A3D]"
                          >
                            {isArabic ? child.labelAr : child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#007A3D]/10 text-[#007A3D]"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {isArabic ? link.labelAr : link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right-side controls */}
        <div className="flex items-center gap-2">
          {/* Language toggle */}
          <Link
            href={toggleLocaleHref}
            className="flex h-9 items-center justify-center rounded-lg border border-gray-200 bg-white px-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
          >
            {isArabic ? "EN" : "\u0639\u0631"}
          </Link>


          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-700 transition-colors hover:bg-gray-100 md:hidden"
          >
            {mobileOpen ? <CloseIcon /> : <HamburgerIcon />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="border-t border-gray-200 bg-white px-4 pb-4 pt-2 md:hidden">
          {NAV_LINKS.map((link) => {
            if (link.children) {
              return (
                <div key={link.label}>
                  <button
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
                  >
                    {isArabic ? link.labelAr : link.label}
                    <ChevronDownIcon />
                  </button>
                  {dropdownOpen && (
                    <div className="ml-4">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block rounded-lg px-3 py-2 text-sm text-gray-600 transition-colors hover:bg-gray-100 hover:text-[#007A3D]"
                        >
                          {isArabic ? child.labelAr : child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#007A3D]/10 text-[#007A3D]"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {isArabic ? link.labelAr : link.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
