"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";

/**
 * Autocomplete search bar for areas.
 *
 * @param {object} props
 * @param {Array<{name:string, nameAr:string, population:number, governorate:string, slug:string}>} props.areas
 */
export default function SearchBar({ areas = [] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const wrapperRef = useRef(null);
  const inputRef = useRef(null);

  // Filter areas whenever query changes
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setOpen(false);
      return;
    }
    const q = query.toLowerCase();
    const filtered = areas
      .filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          (a.nameAr && a.nameAr.includes(query)) ||
          (a.governorate && a.governorate.toLowerCase().includes(q))
      )
      .slice(0, 10);
    setResults(filtered);
    setOpen(filtered.length > 0);
    setActiveIndex(-1);
  }, [query, areas]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = useCallback(
    (area) => {
      setQuery(area.name);
      setOpen(false);
      if (area.governorate && area.slug) {
        router.push(`/area/${area.governorate}/${area.slug}`);
      }
    },
    [router]
  );

  function handleKeyDown(e) {
    if (!open) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => Math.min(prev + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter" && activeIndex >= 0) {
      e.preventDefault();
      handleSelect(results[activeIndex]);
    } else if (e.key === "Escape") {
      setOpen(false);
      inputRef.current?.blur();
    }
  }

  return (
    <div ref={wrapperRef} className="relative w-full max-w-md">
      <div className="relative">
        {/* Search icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search areas..."
          className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-800 placeholder-gray-400 shadow-sm outline-none transition-colors focus:border-[#007A3D] focus:ring-2 focus:ring-[#007A3D]/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:placeholder-gray-500 dark:focus:border-[#D4AF37] dark:focus:ring-[#D4AF37]/20"
          role="combobox"
          aria-expanded={open}
          aria-autocomplete="list"
          aria-controls="search-results"
        />
      </div>

      {/* Dropdown */}
      {open && (
        <ul
          id="search-results"
          role="listbox"
          className="absolute z-50 mt-1 max-h-64 w-full overflow-auto rounded-xl border border-gray-200 bg-white py-1 shadow-lg dark:border-gray-700 dark:bg-gray-900"
        >
          {results.map((area, idx) => (
            <li
              key={`${area.governorate}-${area.slug}`}
              role="option"
              aria-selected={idx === activeIndex}
              className={`cursor-pointer px-4 py-2 text-sm transition-colors ${
                idx === activeIndex
                  ? "bg-[#007A3D]/10 text-[#007A3D] dark:bg-[#D4AF37]/10 dark:text-[#D4AF37]"
                  : "text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800"
              }`}
              onClick={() => handleSelect(area)}
              onMouseEnter={() => setActiveIndex(idx)}
            >
              <span className="font-medium">{area.name}</span>
              {area.population != null && (
                <span className="ml-2 text-gray-400 dark:text-gray-500">
                  &mdash; {area.population.toLocaleString()}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
