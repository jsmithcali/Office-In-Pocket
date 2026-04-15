'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

interface BankAccount {
  id: string;
  provider: string;
  status: string;
  config: any;
  created_at: string;
}

export default function BankingPage() {
  const [accounts, setAccounts] = useState<BankAccount[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [balance, setBalance] = useState<any>(null);

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      const res = await fetch('/api/services/banking');
      const data = await res.json();
      if (data.accounts) {
        setAccounts(data.accounts);
        if (data.accounts[0]?.provider_id) {
          fetchBalance(data.accounts[0].provider_id);
        }
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchBalance = async (accountId: string) => {
    try {
      const res = await fetch(`/api/services/banking?accountId=${accountId}`);
      const data = await res.json();
      if (data.balance) {
        setBalance(data.balance.attributes);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleCreateAccount = async () => {
    setCreating(true);
    try {
      const res = await fetch('/api/services/banking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'createCustomer',
          businessName: 'My Business',
        }),
      });
      const data = await res.json();
      if (data.customer) {
        alert('Business account created! Your debit card will arrive in 5-7 business days.');
        fetchAccounts();
      } else {
        alert('Error: ' + (data.error || 'Please try again later'));
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setCreating(false);
    }
  };

  const handleApplyCredit = async () => {
    setCreating(true);
    try {
      const res = await fetch('/api/services/banking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'applyCredit',
          creditAmount: 5000,
        }),
      });
      const data = await res.json();
      if (data.credit) {
        alert('Credit application submitted! Decision within 2-3 business days.');
      } else {
        alert('Error: ' + (data.error || 'Please try again later'));
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setCreating(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Business Banking</h1>
        <p className="text-gray-600 mt-1">
          Embedded business checking and credit building powered by Unit.
        </p>
      </div>

      <div className="mb-8 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 p-6 text-white">
        <h2 className="text-lg font-semibold">Your Account</h2>
        {accounts.length > 0 ? (
          <div className="mt-4">
            <p className="text-3xl font-bold">
              ${balance?.available ? (balance.available / 100).toFixed(2) : '0.00'}
            </p>
            <p className="text-sm opacity-90">Available Balance</p>
          </div>
        ) : (
          <p className="mt-2 opacity-90">No account yet. Create one to get started.</p>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border bg-white p-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🏦</span>
            <div>
              <h3 className="font-semibold text-gray-900">Business Checking</h3>
              <p className="text-sm text-gray-500">FDIC insured, no monthly fees</p>
            </div>
          </div>
          <ul className="mt-4 space-y-2 text-sm text-gray-600">
            <li>✓ Free debit card</li>
            <li>✓ Mobile banking</li>
            <li>✓ Direct deposit</li>
            <li>✓ ACH payments</li>
          </ul>
          <div className="mt-4">
            {accounts.length > 0 ? (
              <p className="text-green-600 font-medium">Account Active ✓</p>
            ) : (
              <Button
                onClick={handleCreateAccount}
                disabled={creating}
              >
                {creating ? 'Creating...' : 'Create Account'}
              </Button>
            )}
          </div>
        </div>

        <div className="rounded-lg border bg-white p-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl">💳</span>
            <div>
              <h3 className="font-semibold text-gray-900">Business Credit Builder</h3>
              <p className="text-sm text-gray-500">Build credit as you spend</p>
            </div>
          </div>
          <ul className="mt-4 space-y-2 text-sm text-gray-600">
            <li>✓ Reports to credit bureaus</li>
            <li>✓ No hard credit inquiry</li>
            <li>✓ Access your credit score</li>
            <li>✓ Credit limits up to $50k</li>
          </ul>
          <div className="mt-4">
            <Button
              onClick={handleApplyCredit}
              disabled={creating}
              variant="outline"
            >
              {creating ? 'Applying...' : 'Apply for Credit'}
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-lg border bg-white p-6">
        <h3 className="font-semibold text-gray-900">Account Features</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div className="text-center">
            <p className="text-2xl">💰</p>
            <p className="text-sm font-medium">4.5% APY</p>
            <p className="text-xs text-gray-500">On savings</p>
          </div>
          <div className="text-center">
            <p className="text-2xl">💳</p>
            <p className="text-sm font-medium">Virtual Cards</p>
            <p className="text-xs text-gray-500">For online spending</p>
          </div>
          <div className="text-center">
            <p className="text-2xl">📱</p>
            <p className="text-sm font-medium">Mobile App</p>
            <p className="text-xs text-gray-500">Manage from anywhere</p>
          </div>
        </div>
      </div>

      <div className="mt-6 text-center text-sm text-gray-500">
        <p>Banking services provided by Unit and i3 Bank, Member FDIC.</p>
      </div>
    </div>
  );
}