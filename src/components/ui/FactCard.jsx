"use client";

import { useState, useCallback } from "react";

/**
 * "Did you know?" random-fact card.
 *
 * @param {object} props
 * @param {string[]} props.facts — array of fact strings
 */
export default function FactCard({ facts = [] }) {
  const [index, setIndex] = useState(0);

  const showNext = useCallback(() => {
    if (!facts.length) return;
    let next;
    do {
      next = Math.floor(Math.random() * facts.length);
    } while (next === index && facts.length > 1);
    setIndex(next);
  }, [facts, index]);

  if (!facts.length) return null;

  return (
    <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/5 p-5 dark:border-[#D4AF37]/20 dark:bg-[#D4AF37]/5">
      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
        Did you know?
      </p>
      <p className="mb-4 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
        {facts[index]}
      </p>
      <button
        onClick={showNext}
        className="rounded-lg bg-[#D4AF37] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#b8962e]"
      >
        Next Fact
      </button>
    </div>
  );
}
