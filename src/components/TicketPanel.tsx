'use client';

import React, { useEffect, useRef, useState } from 'react';

export type ClientTicketStatus = 'ACTIVE' | 'IN PROGRESS' | 'READY FOR REVIEW' | 'CLOSED';

interface ClientTicket {
  id: number;
  subject: string;
  page: string;
  date: string;
  status: ClientTicketStatus;
  url: string;
  description: string;
  file?: string;
}

// TODO: Replace with data fetched from your API
const CLIENT_TICKETS: ClientTicket[] = [
  {
    id: 1, subject: 'Update Hero Image', page: 'Home', date: '03/15/2026', status: 'ACTIVE',
    url: 'https://clientsite.com', description: 'The current hero image is outdated and needs to be replaced with the new brand visuals we sent over last week.',
  },
  {
    id: 2, subject: 'Fix Broken Link', page: 'About Us', date: '03/12/2026', status: 'IN PROGRESS',
    url: 'https://clientsite.com/about', description: 'The "Our History" link in the second paragraph returns a 404 error. Should point to /about/history.',
  },
  {
    id: 3, subject: 'Change Footer Contact Info', page: 'Global (All)', date: '03/08/2026', status: 'READY FOR REVIEW',
    url: 'https://clientsite.com', description: 'Phone number changed to (555) 123-4567 and email to contact@newdomain.com. Please update across all pages.', file: 'new_contact_info.pdf',
  },
  {
    id: 4, subject: 'Update Privacy Policy', page: 'Legal', date: '02/28/2026', status: 'CLOSED',
    url: 'https://clientsite.com/legal/privacy', description: 'Added new GDPR compliance paragraphs. Attached the updated document for reference.', file: 'privacy_policy_v3.docx',
  },
  {
    id: 5, subject: 'Add Team Photos', page: 'Our Team', date: '02/20/2026', status: 'CLOSED',
    url: 'https://clientsite.com/team', description: 'Three new hires (Sarah, James, Priya) need photos added to the team grid. High-res headshots are in the uploaded zip.', file: 'team_headshots.zip',
  },
  {
    id: 6, subject: 'Redesign Pricing Section', page: 'Pricing', date: '02/14/2026', status: 'ACTIVE',
    url: 'https://clientsite.com/pricing', description: 'Current pricing table is confusing. Would like a three-column card layout similar to Stripe\'s pricing page.',
  },
];

const statusColors: Record<ClientTicketStatus, { text: string; bg: string }> = {
  'ACTIVE':           { text: 'text-[#6BBF7B]', bg: 'bg-[#6BBF7B]/10' },
  'IN PROGRESS':      { text: 'text-[#D4A843]', bg: 'bg-[#D4A843]/10' },
  'READY FOR REVIEW': { text: 'text-[#9B7BC4]', bg: 'bg-[#9B7BC4]/10' },
  'CLOSED':           { text: 'text-[#C46B6B]', bg: 'bg-[#C46B6B]/10' },
};

const statusLabel: Record<ClientTicketStatus, string> = {
  'ACTIVE': 'Active',
  'IN PROGRESS': 'In Progress',
  'READY FOR REVIEW': 'Review',
  'CLOSED': 'Closed',
};

interface TicketPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TicketPanel = ({ isOpen, onClose }: TicketPanelProps) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [dateSort, setDateSort] = useState('NEWEST');

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  // Reset expanded ticket when panel closes
  useEffect(() => {
    if (!isOpen) setExpandedId(null);
  }, [isOpen]);

  // Filter & Sort
  let displayedTickets = CLIENT_TICKETS.filter(t =>
    statusFilter === 'ALL' ? true : t.status === statusFilter
  );

  displayedTickets = [...displayedTickets].sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return dateSort === 'NEWEST' ? dateB - dateA : dateA - dateB;
  });

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <>
      {/* Backdrop overlay */}
      <div
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Slide panel */}
      <div
        ref={panelRef}
        className={`fixed top-0 right-0 h-full w-full max-w-[420px] bg-[#161618] border-l border-borderGray z-50 shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Panel Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-borderGray shrink-0">
          <h3 className="text-lg font-semibold tracking-wide">
            <span className="border-b-[1.5px] border-white pb-1">My Tickets</span>
          </h3>
          <button
            onClick={onClose}
            className="text-textGray hover:text-white transition-colors p-1"
            aria-label="Close panel"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        {/* Sort & Filter Bar */}
        <div className="flex items-center gap-2 px-6 py-3 border-b border-borderGray/50 shrink-0">
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-[#2A2A2D] text-[#8A8A8E] text-xs font-medium rounded-full py-2 pl-3 pr-8 focus:outline-none cursor-pointer appearance-none"
            >
              <option value="ALL">All Statuses</option>
              <option value="ACTIVE">Active</option>
              <option value="IN PROGRESS">In Progress</option>
              <option value="READY FOR REVIEW">Review</option>
              <option value="CLOSED">Closed</option>
            </select>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="#8A8A8E" className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
              <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
            </svg>
          </div>

          <div className="relative">
            <select
              value={dateSort}
              onChange={(e) => setDateSort(e.target.value)}
              className="bg-[#2A2A2D] text-[#8A8A8E] text-xs font-medium rounded-full py-2 pl-3 pr-8 focus:outline-none cursor-pointer appearance-none"
            >
              <option value="NEWEST">Newest First</option>
              <option value="OLDEST">Oldest First</option>
            </select>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="#8A8A8E" className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
              <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
            </svg>
          </div>

          <span className="text-textGray text-[11px] ml-auto">{displayedTickets.length} ticket{displayedTickets.length !== 1 ? 's' : ''}</span>
        </div>

        {/* Ticket List */}
        <div className="overflow-y-auto custom-scrollbar flex-1 px-6 py-4 flex flex-col gap-3">
          {displayedTickets.length === 0 ? (
            <p className="text-textGray text-sm text-center mt-10">No tickets match your filters.</p>
          ) : (
            displayedTickets.map((ticket) => {
              const colors = statusColors[ticket.status];
              const isExpanded = expandedId === ticket.id;
              return (
                <div
                  key={ticket.id}
                  className={`bg-[#1E1E21] rounded-2xl border transition-all duration-200 cursor-pointer ${isExpanded ? 'border-borderGray' : 'border-borderGray/50 hover:border-borderGray'}`}
                  onClick={() => toggleExpand(ticket.id)}
                >
                  {/* Collapsed view (always visible) */}
                  <div className="p-4">
                    {/* Status badge + date */}
                    <div className="flex items-center justify-between mb-2.5">
                      <span className={`text-[11px] font-semibold tracking-widest uppercase px-3 py-1 rounded-full ${colors.text} ${colors.bg}`}>
                        {statusLabel[ticket.status]}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-textGray text-xs font-medium">{ticket.date}</span>
                        {/* Expand/collapse chevron */}
                        <svg
                          xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"
                          className={`w-4 h-4 text-textGray transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                        >
                          <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>

                    {/* Subject */}
                    <h4 className={`text-[15px] font-medium text-white mb-1 ${isExpanded ? '' : 'truncate'}`} title={ticket.subject}>
                      {ticket.subject}
                    </h4>

                    {/* Page (collapsed preview) */}
                    {!isExpanded && (
                      <p className="text-xs text-textGray">
                        Page: <span className="text-gray-300">{ticket.page}</span>
                      </p>
                    )}
                  </div>

                  {/* Expanded detail view — animated with CSS grid rows */}
                  <div
                    className="transition-[grid-template-rows] duration-300 ease-in-out"
                    style={{ display: 'grid', gridTemplateRows: isExpanded ? '1fr' : '0fr' }}
                  >
                    <div className="overflow-hidden">
                      <div className="px-4 pb-4 pt-1 border-t border-borderGray/30 flex flex-col gap-3">
                        <div>
                          <span className="text-[11px] text-textGray uppercase tracking-wider font-semibold">Message</span>
                          <p className="text-[13px] text-gray-300 mt-1 leading-relaxed">{ticket.description}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <span className="text-[11px] text-textGray uppercase tracking-wider font-semibold">Page</span>
                            <p className="text-[13px] text-gray-300 mt-0.5">{ticket.page}</p>
                          </div>
                          <div>
                            <span className="text-[11px] text-textGray uppercase tracking-wider font-semibold">Date Submitted</span>
                            <p className="text-[13px] text-gray-300 mt-0.5">{ticket.date}</p>
                          </div>
                        </div>
                        <div>
                          <span className="text-[11px] text-textGray uppercase tracking-wider font-semibold">Website URL</span>
                          <p className="text-[13px] text-blue-400 mt-0.5 truncate">{ticket.url}</p>
                        </div>
                        {ticket.file && (
                          <div>
                            <span className="text-[11px] text-textGray uppercase tracking-wider font-semibold">Attached File</span>
                            <p className="text-[13px] text-gray-300 mt-0.5 flex items-center gap-1.5">
                              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-textGray shrink-0">
                                <path fillRule="evenodd" d="M15.621 4.379a3 3 0 0 0-4.242 0l-7 7a3 3 0 0 0 4.241 4.243h.001l.497-.5a.75.75 0 0 1 1.064 1.057l-.498.501a4.5 4.5 0 0 1-6.364-6.364l7-7a4.5 4.5 0 0 1 6.368 6.36l-3.455 3.553A2.625 2.625 0 1 1 9.52 9.52l3.45-3.451a.75.75 0 1 1 1.061 1.06l-3.45 3.451a1.125 1.125 0 0 0 1.587 1.595l3.454-3.553a3 3 0 0 0 0-4.242Z" clipRule="evenodd" />
                              </svg>
                              {ticket.file}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </>
  );
};
