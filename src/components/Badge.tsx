'use client';

import React, { useState, useRef, useEffect } from 'react';

export type TicketStatus = 'ACTIVE' | 'IN PROGRESS' | 'READY FOR REVIEW' | 'CLOSED';

interface BadgeProps {
  status: TicketStatus;
  onChange?: (newStatus: TicketStatus) => void;
}

export const Badge = ({ status, onChange }: BadgeProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Colors for styling based on status
  const getStatusColorClass = (s: TicketStatus) => {
    switch (s) {
      case 'CLOSED': return 'text-badge-closed';
      case 'IN PROGRESS': return 'text-badge-in-progress';
      case 'READY FOR REVIEW': return 'text-badge-review';
      case 'ACTIVE':
      default: return 'text-badge-active';
    }
  };

  const getStatusDisplay = (s: TicketStatus) => {
    switch(s) {
      case 'READY FOR REVIEW': return 'REVIEW';
      default: return s; // ACTIVE, IN PROGRESS, CLOSED fit nicely
    }
  };

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (newStatus: TicketStatus) => {
    if (onChange) onChange(newStatus);
    setIsOpen(false);
  };

  const options: TicketStatus[] = ['ACTIVE', 'IN PROGRESS', 'READY FOR REVIEW', 'CLOSED'];

  return (
    <div className="relative w-full max-w-[130px]" ref={dropdownRef}>
      <button 
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`
          w-full bg-[#2A2A2D] 
          ${getStatusColorClass(status)} 
          rounded-full py-2.5 px-2 text-center font-semibold text-[13px] sm:text-sm tracking-widest uppercase shadow-inner flex items-center justify-center gap-1
          hover:bg-[#323235] transition-colors focus:outline-none focus:ring-1 focus:ring-borderGray
        `}
      >
        <span className="truncate">{getStatusDisplay(status)}</span>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 opacity-50 flex-shrink-0">
          <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-1 w-[180px] origin-top-left bg-[#1A1A1C] border border-borderGray rounded-xl shadow-xl overflow-hidden py-1">
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => handleSelect(opt)}
              className={`
                w-full text-left px-4 py-2.5 text-xs font-semibold tracking-wide uppercase transition-colors
                hover:bg-[#2A2A2D]
                ${getStatusColorClass(opt)}
                ${status === opt ? 'bg-[#2A2A2D]/50' : ''}
              `}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
