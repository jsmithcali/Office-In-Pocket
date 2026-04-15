import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';

// Namecheap API integration
// Note: You'll need Namecheap API keys configured in environment

const NAMECHEAP_API_URL = 'https://api.namecheap.com';

interface DomainSearchResult {
  Domain: string;
  Available: boolean;
  Price?: number;
  Error?: string;
}

export async function POST(request: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { action, domain, ...params } = body;

    switch (action) {
      case 'check':
        return await checkDomainAvailability(domain);
      case 'register':
        return await registerDomain(domain, params);
      case 'getInfo':
        return await getDomainInfo(domain);
      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
    }
  } catch (error) {
    console.error('Domain service error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

async function checkDomainAvailability(domain: string): Promise<NextResponse> {
  // This would call Namecheap API in production
  // For now, return mock data
  const mockResult: DomainSearchResult = {
    Domain: domain,
    Available: Math.random() > 0.3,
    Price: 11.28,
  };

  return NextResponse.json({ result: mockResult });
}

async function registerDomain(domain: string, params: any): Promise<NextResponse> {
  // This would call Namecheap API in production
  const mockResult = {
    domain,
    registered: true,
    expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
    nameservers: ['ns1.namecheap.com', 'ns2.namecheap.com'],
  };

  return NextResponse.json({ result: mockResult });
}

async function getDomainInfo(domain: string): Promise<NextResponse> {
  const mockResult = {
    domain,
    status: 'active',
    expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
    nameservers: ['ns1.namecheap.com', 'ns2.namecheap.com'],
    autoRenew: true,
  };

  return NextResponse.json({ result: mockResult });
}