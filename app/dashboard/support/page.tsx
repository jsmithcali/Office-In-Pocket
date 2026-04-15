'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function SupportPage() {
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject, description, priority }),
      });
      if (res.ok) {
        setSubmitted(true);
        setSubject('');
        setDescription('');
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Support</h1>
        <p className="text-gray-600 mt-1">
          Get help from our AI support or submit a ticket.
        </p>
      </div>

      <div className="mb-8 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
        <h2 className="text-xl font-semibold">AI Support Assistant</h2>
        <p className="mt-1 opacity-90">
          Get instant answers to your questions. Powered by AI.
        </p>
        <div className="mt-4 flex gap-4">
          <Button variant="outline" className="bg-white text-blue-600 hover:bg-gray-100">
            Start Live Chat
          </Button>
          <Button variant="outline" className="border-white text-white hover:bg-white/10">
            Request Live Agent
          </Button>
        </div>
      </div>

      <div className="rounded-lg border bg-white p-6">
        <h2 className="text-lg font-semibold text-gray-900">Submit a Support Ticket</h2>
        {submitted ? (
          <div className="mt-4 rounded-lg bg-green-50 p-4 text-green-800">
            <p className="font-medium">Ticket submitted successfully!</p>
            <p className="text-sm">We&apos;ll get back to you within 24 hours.</p>
            <Button
              variant="link"
              className="mt-2 h-auto p-0 text-green-700"
              onClick={() => setSubmitted(false)}
            >
              Submit another ticket
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                placeholder="Brief description of your issue"
              />
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                placeholder="Provide more details..."
              />
            </div>
            <div>
              <label htmlFor="priority" className="block text-sm font-medium text-gray-700">
                Priority
              </label>
              <select
                id="priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
            <Button type="submit" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Ticket'}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}