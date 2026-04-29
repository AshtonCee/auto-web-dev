'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Badge, TicketStatus } from "@/components/Badge";

interface DashboardTicket {
  id: number;
  status: TicketStatus;
  client: string;
  subject: string;
  page: string;
  date: string;
  url: string;
  description: string;
  file?: string;
}

const DUMMY_TICKETS: DashboardTicket[] = [
  { id: 1, status: 'ACTIVE', client: 'TechNova Corp', subject: 'Update Hero Image', page: 'Home', date: '03/15/2026', url: 'https://technovacorp.com', description: 'The current hero image is outdated and needs to be replaced with the new brand visuals sent over last week. Please use the high-res version.' },
  { id: 2, status: 'CLOSED', client: 'BluePeak Media', subject: 'Fix Broken Link', page: 'About Us', date: '03/14/2026', url: 'https://bluepeakmedia.com/about', description: 'The "Our History" link in the second paragraph returns a 404 error. Should point to /about/history.' },
  { id: 3, status: 'ACTIVE', client: 'Summit Financial', subject: 'Add Team Photos', page: 'Our Team', date: '03/14/2026', url: 'https://summitfinancial.com/team', description: 'Three new hires (Sarah, James, Priya) need headshots added to the team grid.', file: 'team_headshots.zip' },
  { id: 4, status: 'ACTIVE', client: 'Aurora Health', subject: 'Change Footer Contact Info', page: 'Global (All)', date: '03/13/2026', url: 'https://aurorahealth.com', description: 'Phone number changed to (555) 123-4567 and email to contact@aurorahealth.com. Update across all pages.', file: 'new_contact_info.pdf' },
  { id: 5, status: 'CLOSED', client: 'Quantum Dynamics', subject: 'Update Privacy Policy', page: 'Legal', date: '03/12/2026', url: 'https://quantumdynamics.com/legal/privacy', description: 'Added new GDPR compliance paragraphs. Attached the updated document.', file: 'privacy_policy_v3.docx' },
  { id: 6, status: 'ACTIVE', client: 'Nexus Retail', subject: 'Revise Product Descriptions', page: 'Shop', date: '03/12/2026', url: 'https://nexusretail.com/shop', description: 'Product descriptions for items #204, #318, and #412 need updating. New copy is in the attached spreadsheet.', file: 'product_copy_updates.xlsx' },
  { id: 7, status: 'CLOSED', client: 'Zephyr Logistics', subject: 'Change Map Location', page: 'Contact', date: '03/11/2026', url: 'https://zephyrlogistics.com/contact', description: 'We moved offices. New address: 500 Innovation Drive, Suite 300, Austin TX. Please update the embedded Google Map pin.' },
  { id: 8, status: 'ACTIVE', client: 'Echo Systems', subject: 'Add New Blog Post', page: 'Blog', date: '03/11/2026', url: 'https://echosystems.com/blog', description: 'Please publish the attached blog article titled "The Future of Cloud Infrastructure" with the included featured image.', file: 'cloud_infra_blog.docx' },
  { id: 9, status: 'ACTIVE', client: 'Pinnacle Consulting', subject: 'Update Testimonials', page: 'Services', date: '03/10/2026', url: 'https://pinnacleconsulting.com/services', description: 'Replace the existing three testimonials with the new ones provided below. Include client names and company logos.' },
  { id: 10, status: 'CLOSED', client: 'Starlight Resorts', subject: 'Change Booking Button Color', page: 'Home', date: '03/09/2026', url: 'https://starlightresorts.com', description: 'The "Book Now" CTA button should change from red (#FF4444) to our new brand teal (#0891B2).' },
  { id: 11, status: 'ACTIVE', client: 'Vortex Industries', subject: 'Add SEO Meta Tags', page: 'Products', date: '03/09/2026', url: 'https://vortexindustries.com/products', description: 'Each product page needs unique meta titles and descriptions. Attached CSV has the copy for all 24 product pages.', file: 'seo_meta_tags.csv' },
  { id: 12, status: 'CLOSED', client: 'Horizon Events', subject: 'Upload Event PDF', page: 'Schedule', date: '03/08/2026', url: 'https://horizonevents.com/schedule', description: 'Replace the current event schedule PDF with the Q2 2026 version attached.', file: 'q2_2026_schedule.pdf' },
  { id: 13, status: 'ACTIVE', client: 'Lumina Creative', subject: 'Redesign Pricing Section', page: 'Pricing', date: '03/08/2026', url: 'https://luminacreative.com/pricing', description: 'Current pricing table is confusing. Would like a three-column card layout similar to Stripe\'s pricing page.' },
  { id: 14, status: 'CLOSED', client: 'AeroTech Solutions', subject: 'Fix Mobile Navigation', page: 'Global (Nav)', date: '03/07/2026', url: 'https://aerotechsolutions.com', description: 'The hamburger menu on mobile doesn\'t close after selecting a link. Tested on iOS Safari and Chrome Android.' },
  { id: 15, status: 'ACTIVE', client: 'Crescent Foods', subject: 'Update Menu PDF', page: 'Menu', date: '03/06/2026', url: 'https://crescentfoods.com/menu', description: 'Spring menu is now available. Please swap out the winter menu PDF with the attached spring version.', file: 'spring_menu_2026.pdf' },
];

export default function Dashboard() {
  const [tickets, setTickets] = useState(DUMMY_TICKETS);
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [clientSort, setClientSort] = useState<string>('NONE');
  const [dateSort, setDateSort] = useState<string>('NONE');
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [showArrow, setShowArrow] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const checkScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) { setShowArrow(false); return; }
    // Show arrow if there's more content below the current scroll position
    const hasMore = el.scrollHeight - el.scrollTop - el.clientHeight > 2;
    setShowArrow(hasMore);
  }, []);

  const handleStatusChange = (id: number, newStatus: TicketStatus) => {
    setTickets(prev => prev.map(t => t.id === id ? { ...t, status: newStatus } : t));
  };

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  // 1. Filter
  const displayedTickets = tickets.filter(t =>
    statusFilter === 'ALL' ? true : t.status === statusFilter
  );

  // 2. Sort
  if (clientSort !== 'NONE') {
    displayedTickets.sort((a, b) => {
      if (clientSort === 'ASC') return a.client.localeCompare(b.client);
      return b.client.localeCompare(a.client);
    });
  } else if (dateSort !== 'NONE') {
    displayedTickets.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      if (dateSort === 'NEWEST') return dateB - dateA;
      return dateA - dateB;
    });
  }

  // Re-check scroll whenever tickets/filters/expanded state changes
  useEffect(() => {
    checkScroll();
    const el = scrollContainerRef.current;
    if (el) el.addEventListener('scroll', checkScroll);
    window.addEventListener('resize', checkScroll);
    return () => {
      if (el) el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [checkScroll, displayedTickets.length, expandedId]);

  return (
    <main className="min-h-screen flex flex-col pt-10 sm:pt-16 pb-12 px-6 sm:px-12 relative overflow-x-hidden">

      {/* Top Header */}
      <header className="w-full max-w-[1200px] mx-auto mb-12 sm:mb-16">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-wide">PRODUCT NAME</h1>
      </header>

      {/* Main Content Container */}
      <section className="w-full max-w-[1000px] mx-auto flex flex-col relative">

        {/* Section Title & Filters */}
        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4 pr-10">
          <h2 className="inline-block text-xl font-semibold tracking-wide border-b-[1.5px] border-white pb-1 w-max">
            Tickets
          </h2>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="relative inline-block">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-[#2A2A2D] text-[#8A8A8E] text-xs sm:text-sm font-medium rounded-full py-2.5 pl-3 sm:pl-4 pr-9 focus:outline-none focus:ring-1 focus:ring-borderGray cursor-pointer appearance-none"
              >
                <option value="ALL">All Statuses</option>
                <option value="ACTIVE">Active</option>
                <option value="IN PROGRESS">In Progress</option>
                <option value="READY FOR REVIEW">Ready for Review</option>
                <option value="CLOSED">Closed</option>
              </select>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="#8A8A8E" className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
              </svg>
            </div>

            <div className="relative inline-block">
              <select
                value={clientSort}
                onChange={(e) => { setClientSort(e.target.value); setDateSort('NONE'); }}
                className="bg-[#2A2A2D] text-[#8A8A8E] text-xs sm:text-sm font-medium rounded-full py-2.5 pl-3 sm:pl-4 pr-9 focus:outline-none focus:ring-1 focus:ring-borderGray cursor-pointer appearance-none"
              >
                <option value="NONE">Sort Client: None</option>
                <option value="ASC">Client: A-Z</option>
                <option value="DESC">Client: Z-A</option>
              </select>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="#8A8A8E" className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
              </svg>
            </div>

            <div className="relative inline-block">
              <select
                value={dateSort}
                onChange={(e) => { setDateSort(e.target.value); setClientSort('NONE'); }}
                className="bg-[#2A2A2D] text-[#8A8A8E] text-xs sm:text-sm font-medium rounded-full py-2.5 pl-3 sm:pl-4 pr-9 focus:outline-none focus:ring-1 focus:ring-borderGray cursor-pointer appearance-none"
              >
                <option value="NONE">Sort Date: None</option>
                <option value="NEWEST">Date: Newest</option>
                <option value="OLDEST">Date: Oldest</option>
              </select>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="#8A8A8E" className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        {/* Ticket Queue Wrapper */}
        <div className="relative w-full pr-6 sm:pr-8">

          {/* Header Row */}
          <div className="grid grid-cols-[120px_0.8fr_1.3fr_0.9fr_1.2fr] md:grid-cols-[140px_0.8fr_1.3fr_0.7fr_150px] gap-3 sm:gap-6 mb-3 px-1 relative">
            <div className="font-medium text-[15px] sm:text-[16px]">Status</div>
            <div className="font-medium text-[15px] sm:text-[16px]">Client</div>
            <div className="font-medium text-[15px] sm:text-[16px]">Subject</div>
            <div className="font-medium text-[15px] sm:text-[16px]">Page</div>
            <div className="font-medium text-[15px] sm:text-[16px]">Date</div>
          </div>

          {/* Rows Container (Scrollable) */}
          <div ref={scrollContainerRef} className="flex flex-col max-h-[430px] overflow-y-auto custom-scrollbar pr-2">
            {displayedTickets.map((ticket) => {
              const opacityHover = ticket.status === 'CLOSED' ? "opacity-90 transition-opacity hover:opacity-100" : "";
              const isExpanded = expandedId === ticket.id;

              return (
                <div key={ticket.id} className={`border-t border-borderGray relative group ${opacityHover}`}>
                  {/* Main Row */}
                  <div
                    className="grid grid-cols-[120px_0.8fr_1.3fr_0.9fr_1.2fr] md:grid-cols-[140px_0.8fr_1.3fr_0.7fr_150px] gap-3 sm:gap-6 items-center py-5 cursor-pointer"
                    onClick={() => toggleExpand(ticket.id)}
                  >

                    <div onClick={(e) => e.stopPropagation()}>
                      <Badge
                        status={ticket.status}
                        onChange={(newStatus) => handleStatusChange(ticket.id, newStatus)}
                      />
                    </div>

                    <div className="bg-inputBg text-textGray rounded-full py-2.5 px-4 sm:px-5 text-[15px] font-medium shadow-inner truncate w-full" title={ticket.client}>
                      {ticket.client}
                    </div>
                    <div className="bg-inputBg text-textGray rounded-full py-2.5 px-4 sm:px-5 text-[15px] font-medium shadow-inner text-center truncate w-full" title={ticket.subject}>
                      {ticket.subject}
                    </div>
                    <div className="bg-inputBg text-textGray rounded-full py-2.5 px-4 sm:px-5 text-[15px] font-medium shadow-inner text-center w-full truncate" title={ticket.page}>
                      {ticket.page}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="bg-inputBg text-textGray rounded-full py-2.5 px-4 sm:px-5 text-[15px] font-medium shadow-inner text-center flex-1 truncate whitespace-nowrap" title={ticket.date}>
                        {ticket.date}
                      </div>
                      <svg
                        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"
                        className={`w-4 h-4 text-textGray shrink-0 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                      >
                        <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                      </svg>
                    </div>

                  </div>

                  {/* Expanded Detail Section — animated with CSS grid rows */}
                  <div
                    className="transition-[grid-template-rows] duration-300 ease-in-out"
                    style={{ display: 'grid', gridTemplateRows: isExpanded ? '1fr' : '0fr' }}
                  >
                    <div className="overflow-hidden">
                      <div className="bg-[#1E1E21] rounded-2xl mx-1 mb-4 p-5 border border-borderGray/50 flex flex-col gap-3">
                        <div>
                          <span className="text-[11px] text-textGray uppercase tracking-wider font-semibold">Message</span>
                          <p className="text-[13px] text-gray-300 mt-1 leading-relaxed">{ticket.description}</p>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <span className="text-[11px] text-textGray uppercase tracking-wider font-semibold">Client</span>
                            <p className="text-[13px] text-gray-300 mt-0.5">{ticket.client}</p>
                          </div>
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
            })}
          </div>

        </div>

        {/* Footer Down Arrow — fades in/out without layout shift */}
        <div className={`w-full flex justify-center mt-6 pr-6 sm:pr-8 transition-opacity duration-300 ${showArrow ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-white cursor-pointer hover:text-gray-300 transition-colors"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.5"
            onClick={() => scrollContainerRef.current?.scrollBy({ top: 200, behavior: 'smooth' })}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>

      </section>
    </main>
  );
}
