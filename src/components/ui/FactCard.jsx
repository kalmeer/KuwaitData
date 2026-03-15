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
    <div className="rounded-2xl border border-[#CE1126]/30 bg-[#CE1126]/5 p-5">
      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#CE1126]">
        Did you know?
      </p>
      <p className="mb-4 text-sm leading-relaxed text-gray-700">
        {facts[index]}
      </p>
      <button
        onClick={showNext}
        className="rounded-lg bg-[#CE1126] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#a80e1f]"
      >
        Next Fact
      </button>
    </div>
  );
}
