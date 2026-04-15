'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';

const SERVICES = [
  {
    id: 'address',
    name: 'Virtual Address',
    description: 'A professional business address for mail and packages. Includes mail scanning and forwarding.',
    icon: '📍',
    price: 29,
    priceUnit: '/mo',
    provider: 'Opus Virtual Offices',
    features: ['Business address', 'Mail scanning', 'Mail forwarding', 'Package handling'],
  },
  {
    id: 'phone',
    name: 'AI Phone Agent',
    description: '24/7 AI-powered receptionist. Answers calls, schedules appointments, and handles inquiries.',
    icon: '📞',
    price: 49,
    priceUnit: '/mo',
    provider: 'Retell AI',
    features: ['24/7 answering', 'Appointment scheduling', 'Call routing', 'Voicemail transcription'],
  },
  {
    id: 'domain',
    name: 'Business Domain',
    description: 'Register your custom .com or other TLD. Includes free WHOIS privacy.',
    icon: '🌐',
    price: 15,
    priceUnit: '/yr',
    provider: 'Namecheap',
    features: ['Free WHOIS privacy', 'DNS management', 'Auto-renewal', 'Domain forwarding'],
  },
  {
    id: 'logo',
    name: 'AI Logo Generator',
    description: 'Generate a professional business logo using AI. Multiple styles and formats.',
    icon: '🎨',
    price: 10,
    priceUnit: '/mo',
    provider: 'Looka/DALL-E',
    features: ['AI generation', 'Multiple styles', 'High-res exports', 'Transparent PNG'],
  },
  {
    id: 'email',
    name: 'Business Email',
    description: 'Professional email with your domain. 30GB storage per user.',
    icon: '✉️',
    price: 7,
    priceUnit: '/user/mo',
    provider: 'Google Workspace',
    features: ['Gmail integration', '30GB storage', 'Video meetings', 'Shared calendars'],
  },
  {
    id: 'website',
    name: 'Website Builder',
    description: 'Build a professional business website with AI. Drag and drop interface.',
    icon: '🖥️',
    price: 15,
    priceUnit: '/mo',
    provider: 'Framer',
    features: ['AI generation', 'Custom domain', 'SEO tools', 'Mobile responsive'],
  },
  {
    id: 'fax',
    name: 'Online Fax',
    description: 'Send and receive faxes digitally. No fax machine needed.',
    icon: '📠',
    price: 10,
    priceUnit: '/mo',
    provider: 'RingCentral',
    features: ['Send/receive faxes', 'Fax to email', 'Signatures', 'Digital storage'],
  },
  {
    id: 'meeting',
    name: 'Meeting Recorder',
    description: 'AI-powered meeting transcription. Records, transcribes, and summarizes.',
    icon: '🎙️',
    price: 15,
    priceUnit: '/user/mo',
    provider: 'Fireflies.ai',
    features: ['Auto recording', 'Transcription', 'Highlight extraction', 'CRM integration'],
  },
  {
    id: 'calendar',
    name: 'Calendar & Meetings',
    description: 'Scheduling and video meetings. Book pages and video conferencing.',
    icon: '📅',
    price: 15,
    priceUnit: '/mo',
    provider: 'Cal.com',
    features: ['Booking pages', 'Video meetings', 'Calendar sync', '自動リマインダー'],
  },
  {
    id: 'docs',
    name: 'Doc Storage + eSign',
    description: 'Document storage with electronic signatures. Secure and legally binding.',
    icon: '📄',
    price: 15,
    priceUnit: '/mo',
    provider: 'Supabase + PandaDoc',
    features: ['Unlimited storage', 'e-Signatures', 'Version history', 'Access control'],
  },
  {
    id: 'banking',
    name: 'Business Checking',
    description: 'Embedded business checking account. FDIC insured, debit card, and financial management.',
    icon: '🏦',
    price: 0,
    priceUnit: '/mo',
    provider: 'Unit',
    features: ['Business checking', 'Debit card', 'FDIC insured', 'Mobile banking'],
    requiresApplication: true,
  },
  {
    id: 'credit',
    name: 'Business Credit Builder',
    description: 'Build business credit with every transaction. Reports to business credit bureaus.',
    icon: '💳',
    price: 0,
    priceUnit: '/mo',
    provider: 'Unit',
    features: ['Credit building', 'Reports to bureaus', 'Credit score access', 'No hard inquiry'],
    requiresApplication: true,
  },
];

export default function ServicesPage() {
  const [activeService, setActiveService] = useState<string | null>(null);
  const [loading, setLoading] = useState<string | null>(null);

  const handleAddService = async (serviceId: string) => {
    const service = SERVICES.find(s => s.id === serviceId);
    setLoading(serviceId);
    
    try {
      if (service?.requiresApplication) {
        const res = await fetch('/api/services/banking', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: serviceId === 'banking' ? 'createCustomer' : 'applyCredit',
            businessName: 'My Business',
          }),
        });
        const data = await res.json();
        if (data.customer || data.credit) {
          alert(serviceId === 'banking' 
            ? 'Business account created! Your debit card will arrive in 5-7 business days.'
            : 'Credit application submitted! You will receive a decision within 2-3 business days.');
        } else {
          alert('Error: ' + (data.error || 'Please try again later'));
        }
      } else {
        const res = await fetch('/api/subscriptions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            serviceType: serviceId,
            provider: service?.provider,
            config: {},
          }),
        });
        if (res.ok) {
          alert('Service added! Configuration coming soon.');
        }
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(null);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Services</h1>
        <p className="text-gray-600 mt-1">
          Add business services to your account.
        </p>
      </div>

      <div className="space-y-4">
        {SERVICES.map((service) => (
          <div
            key={service.id}
            className="rounded-lg border bg-white p-6 shadow-sm"
          >
            <div className="flex items-start gap-4">
              <span className="text-3xl">{service.icon}</span>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{service.name}</h3>
                    <p className="mt-1 text-sm text-gray-600">{service.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">
                      ${service.price}
                      <span className="text-sm font-normal text-gray-500">{service.priceUnit}</span>
                    </p>
                    <p className="text-xs text-gray-500">via {service.provider}</p>
                  </div>
                </div>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-4">
                  <Button
                    size="sm"
                    onClick={() => handleAddService(service.id)}
                    disabled={loading === service.id}
                  >
                    {loading === service.id ? 'Adding...' : 'Add Service'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}