
import React, { useState } from 'react';

interface ExplanationAccordionProps {
  explanation: string;
}

const ArrowIcon = ({ isOpen }: { isOpen: boolean }) => (
  <svg className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

export const ExplanationAccordion: React.FC<ExplanationAccordionProps> = ({ explanation }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mt-4 border-t border-slate-700 pt-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center w-full text-left text-brand-orange font-semibold hover:text-orange-300 transition"
        aria-expanded={isOpen}
      >
        <span>Toon uitleg</span>
        <ArrowIcon isOpen={isOpen} />
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="text-slate-300 pt-3">{explanation}</p>
        </div>
      </div>
    </div>
  );
};
