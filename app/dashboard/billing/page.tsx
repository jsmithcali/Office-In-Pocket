'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price: 29,
    description: 'Perfect for getting started',
    features: [
      'Virtual Business Address',
      'Domain Registration',
      'Business Email (1 user)',
      'Document Storage',
      'e-Signatures',
      'Basic Support',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 79,
    description: 'Most popular for growing businesses',
    features: [
      'Everything in Starter',
      'AI Phone Agent',
      'Website Builder',
      'Online Fax',
      'Meeting Recorder',
      'calendar & Meetings',
      'Priority Support',
    ],
    popular: true,
  },
  {
    id: 'business',
    name: 'Business',
    price: 149,
    description: 'For established businesses',
    features: [
      'Everything in Professional',
      'Team Members (up to 5)',
      'Advanced Analytics',
      'API Access',
      'Dedicated Support',
      'Custom Integrations',
    ],
  },
];

export default function BillingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);

  const handleSubscribe = async (planId: string) => {
    setLoading(planId);
    try {
      const res = await fetch('/api/invoices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planType: planId, teamMembers: 0 }),
      });
      const data = await res.json();
      if (data.sessionUrl) {
        window.location.href = data.sessionUrl;
      } else {
        alert('Error creating checkout. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error creating checkout. Please try again.');
    } finally {
      setLoading(null);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Pricing Plans</h1>
        <p className="text-gray-600 mt-1">
          Choose the plan that works best for your business.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {PLANS.map((plan) => (
          <div
            key={plan.id}
            className={`relative rounded-lg border bg-white p-6 ${plan.popular ? 'border-blue-500 ring-2 ring-blue-500' : ''}`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
                Most Popular
              </div>
            )}
            <h3 className="text-lg font-semibold text-gray-900">{plan.name}</h3>
            <div className="mt-2 flex items-baseline">
              <span className="text-3xl font-bold text-gray-900">${plan.price}</span>
              <span className="text-gray-500">/month</span>
            </div>
            <p className="mt-1 text-sm text-gray-500">{plan.description}</p>
            <ul className="mt-6 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center text-sm text-gray-600">
                  <svg
                    className="mr-2 h-4 w-4 text-green-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Button
                className="w-full"
                variant={plan.popular ? 'default' : 'outline'}
                disabled={loading === plan.id}
                onClick={() => handleSubscribe(plan.id)}
              >
                {loading === plan.id ? 'Loading...' : `Get Started - $${plan.price}/mo`}
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-lg bg-gray-50 p-6">
        <h3 className="font-semibold text-gray-900">Team Members</h3>
        <p className="mt-1 text-sm text-gray-600">
          Add more team members for $15/month each.
        </p>
      </div>
    </div>
  );
}