'use client';

import { useState } from 'react';
import { Button } from "@/components/Button";

// TODO: Replace with your actual API endpoint
const API_LOGIN_URL = '/api/login';

export default function Home() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [attempted, setAttempted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    setAttempted(true);

    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(API_LOGIN_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: username,
          password: password,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.message || `Login failed (${response.status})`);
      }

      const data = await response.json();
      // TODO: Handle successful login (e.g., store token, redirect to /dashboard)
      console.log('Login successful:', data);
      window.location.href = '/dashboard';

    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-6 relative">
      
      {/* Top Header (Top Left) */}
      <header className="absolute top-6 left-6 sm:top-10 sm:left-10">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-wide">PRODUCT NAME</h1>
      </header>

      {/* Centered Card */}
      <section className="w-full max-w-[24rem] p-6 sm:p-8 rounded-[2.5rem] flex flex-col items-center">
        
        {/* Login Portal Title */}
        <div className="w-[85%] border-b border-borderGray pb-3 mb-8 text-center">
          <h2 className="text-3xl font-medium tracking-wide">Login Portal</h2>
        </div>

        {/* Error Message */}
        {error && (
          <div className="w-full mb-4 text-center text-sm text-red-400 bg-red-400/10 rounded-full py-2 px-4">
            {error}
          </div>
        )}

        {/* Form Inputs (Vertical Stack) */}
        <form className="w-full flex flex-col gap-4" onSubmit={handleSubmit}>
          
          {/* Username Input */}
          <div className="w-full">
            <input 
              type="text" 
              placeholder="USERNAME"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className={`w-full bg-inputBg text-sm tracking-[0.25em] font-medium text-center text-white placeholder:text-textGray rounded-full py-4 px-6 focus:outline-none focus:ring-2 transition-all ${attempted && !username.trim() ? 'ring-2 ring-red-500/70 focus:ring-red-500' : 'focus:ring-[#21527B]'}`}
              aria-label="Username"
              autoComplete="username"
            />
          </div>
          
          {/* Password Input */}
          <div className="w-full">
            <input 
              type="password" 
              placeholder="PASSWORD"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full bg-inputBg text-sm tracking-[0.25em] font-medium text-center text-white placeholder:text-textGray rounded-full py-4 px-6 focus:outline-none focus:ring-2 transition-all ${attempted && !password.trim() ? 'ring-2 ring-red-500/70 focus:ring-red-500' : 'focus:ring-[#21527B]'}`}
              aria-label="Password"
              autoComplete="current-password"
            />
          </div>

          {/* Form Actions (Horizontal Row) */}
          <div className="flex gap-4 mt-2">
            <Button type="button" variant="gray">Sign Up</Button>
            <Button type="submit" variant="blue" disabled={isLoading}>
              {isLoading ? 'Logging in...' : 'Login'}
            </Button>
          </div>
          
        </form>
      </section>

    </main>
  );
}
