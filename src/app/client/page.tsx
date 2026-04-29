'use client';

import { useState, useRef } from 'react';
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { TicketPanel } from "@/components/TicketPanel";

// TODO: Replace with your actual API endpoint
const API_SUBMIT_URL = '/api/tickets';

export default function ClientForm() {
  const [url, setUrl] = useState('');
  const [page, setPage] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [attempted, setAttempted] = useState(false);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    setAttempted(true);

    if (!url.trim() || !page.trim() || !subject.trim() || !description.trim()) {
      setError('Please fill in all required fields.');
      return;
    }

    setIsLoading(true);

    try {
      // Use FormData to support both text fields and file upload
      const formData = new FormData();
      formData.append('url', url);
      formData.append('page', page);
      formData.append('subject', subject);
      formData.append('description', description);
      if (file) {
        formData.append('file', file);
      }

      const response = await fetch(API_SUBMIT_URL, {
        method: 'POST',
        // Note: Do NOT set Content-Type header manually with FormData — 
        // the browser sets it automatically with the correct multipart boundary
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.message || `Submission failed (${response.status})`);
      }

      // Reset form on success
      setSuccess('Your request has been submitted successfully!');
      setUrl('');
      setPage('');
      setSubject('');
      setDescription('');
      setFile(null);
      setAttempted(false);
      if (fileInputRef.current) fileInputRef.current.value = '';

    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex justify-center pt-28 pb-12 px-6 sm:px-12 relative items-start">
      
      {/* Top Header */}
      <header className="w-full flex justify-between items-center absolute top-8 left-1/2 -translate-x-1/2 px-8 sm:px-12 max-w-[1400px]">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-wide">PRODUCT NAME</h1>
        <button
          type="button"
          onClick={() => setIsPanelOpen(true)}
          className="cursor-pointer text-lg sm:text-xl font-semibold tracking-wide text-white hover:text-gray-300 transition-colors flex items-center gap-2"
        >
          Tickets &rarr;
        </button>
      </header>

      {/* Main Form Container */}
      <section className="w-full max-w-2xl mt-6 sm:mt-10 flex flex-col">

        {/* Status Messages */}
        {error && (
          <div className="w-full mb-4 text-center text-sm text-red-400 bg-red-400/10 rounded-full py-2.5 px-4">
            {error}
          </div>
        )}
        {success && (
          <div className="w-full mb-4 text-center text-sm text-green-400 bg-green-400/10 rounded-full py-2.5 px-4">
            {success}
          </div>
        )}
        
        <form className="w-full flex flex-col gap-6" onSubmit={handleSubmit}>
          
          {/* Top Row: URL & Page */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 relative">
            <Input 
              type="url" 
              id="url" 
              label="Website URL" 
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className={attempted && !url.trim() ? 'ring-2 ring-red-500/70' : ''}
            />
            <Input 
              type="text" 
              id="page" 
              label="Page To Be Changed" 
              value={page}
              onChange={(e) => setPage(e.target.value)}
              className={attempted && !page.trim() ? 'ring-2 ring-red-500/70' : ''}
            />
          </div>

          {/* Middle Row: Subject */}
          <Input 
            type="text" 
            id="subject" 
            label="Subject" 
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className={attempted && !subject.trim() ? 'ring-2 ring-red-500/70' : ''}
          />

          {/* Bottom Row: What do you need changed? */}
          <Input 
            id="description" 
            label="What do you need changed?" 
            isTextArea 
            rows={7}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={attempted && !description.trim() ? 'ring-2 ring-red-500/70' : ''}
          />

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mt-4">
            
            {/* Upload File */}
            <div className="flex flex-col items-center">
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.gif,.svg,.webp,.txt,.csv,.xlsx"
              />
              <Button type="button" variant="blue" fullWidth onClick={handleFileSelect}>
                Upload file
              </Button>
              <span className="text-[13px] text-textGray mt-2.5 font-light tracking-wide truncate max-w-full">
                {file ? file.name : 'No file selected'}
              </span>
            </div>
            
            {/* Submit Request */}
            <div className="flex flex-col items-start mt-0">
              <Button type="submit" variant="blue" fullWidth disabled={isLoading}>
                {isLoading ? 'Submitting...' : 'Submit Request'}
              </Button>
            </div>

          </div>

        </form>
      </section>

      {/* Ticket Panel */}
      <TicketPanel isOpen={isPanelOpen} onClose={() => setIsPanelOpen(false)} />

    </main>
  );
}
