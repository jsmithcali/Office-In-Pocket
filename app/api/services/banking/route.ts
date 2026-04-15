import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { createServiceClient } from '@/lib/supabase';
import * as unit from '@/lib/unit';

export async function POST(request: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { action, ...params } = body;

    switch (action) {
      case 'createCustomer':
        return await createBusinessCustomer(userId, params);
      case 'createAccount':
        return await createDepositAccount(userId, params);
      case 'getAccount':
        return await getAccount(params.accountId);
      case 'getBalance':
        return await getBalance(params.accountId);
      case 'applyCredit':
        return await applyForCredit(userId, params);
      case 'getCard':
        return await getDebitCard(params.accountId);
      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
    }
  } catch (error: any) {
    console.error('Banking service error:', error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const url = new URL(request.url);
    const accountId = url.searchParams.get('accountId');

    if (accountId) {
      return await getAccountDetails(accountId);
    }

    return await listBankingAccounts(userId);
  } catch (error: any) {
    console.error('Banking service error:', error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}

async function createBusinessCustomer(userId: string, params: any) {
  const { businessName, address, phone } = params;

  const supabase = createServiceClient();
  
  const { data: userData } = await supabase
    .from('users')
    .select('email, full_name')
    .eq('id', userId)
    .single();

  try {
    const customer = await unit.createBusinessCustomer({
      bankName: params.bankName || 'i3 Bank',
      businessName: businessName || userData?.full_name || 'My Business',
      address: {
        street: address?.street || '5230 Newell Rd',
        city: address?.city || 'San Francisco',
        state: address?.state || 'CA',
        postalCode: address?.postalCode || '94102',
        country: address?.country || 'US'
      },
      ein: params.ein || '123456789',
      businessVertical: params.businessVertical || 'Other',
      phone: { countryCode: '1', number: phone || '5551234567' },
      tags: { userId }
    });

    await supabase
      .from('subscriptions')
      .insert({
        user_id: userId,
        service_type: 'banking',
        provider: 'Unit',
        provider_id: customer.data.id,
        config: { customerId: customer.data.id, type: 'business' },
        status: 'active'
      });

    return NextResponse.json({ customer: customer.data });
  } catch (error: any) {
    console.error('Create customer error:', error);
    return NextResponse.json({ error: error.message || 'Failed to create customer' }, { status: 500 });
  }
}

async function createDepositAccount(userId: string, params: any) {
  const { customerId, depositProduct = 'checking' } = params;

  try {
    const account = await unit.createDepositAccount(customerId, {
      depositProduct,
      tags: { userId }
    });

    return NextResponse.json({ account: account.data });
  } catch (error: any) {
    console.error('Create account error:', error);
    return NextResponse.json({ error: error.message || 'Failed to create account' }, { status: 500 });
  }
}

async function getAccount(accountId: string) {
  try {
    const account = await unit.getAccount(accountId);
    return NextResponse.json({ account: account.data });
  } catch (error: any) {
    console.error('Get account error:', error);
    return NextResponse.json({ error: error.message || 'Failed to get account' }, { status: 500 });
  }
}

async function getBalance(accountId: string) {
  try {
    const balance = await unit.getBalance(accountId);
    return NextResponse.json({ balance: balance.data });
  } catch (error: any) {
    console.error('Get balance error:', error);
    return NextResponse.json({ error: error.message || 'Failed to get balance' }, { status: 500 });
  }
}

async function getAccountDetails(accountId: string) {
  try {
    const account = await unit.getAccount(accountId);
    const balance = await unit.getBalance(accountId);
    return NextResponse.json({ account: account.data, balance: balance.data });
  } catch (error: any) {
    console.error('Get account details error:', error);
    return NextResponse.json({ error: error.message || 'Failed to get account details' }, { status: 500 });
  }
}

async function applyForCredit(userId: string, params: any) {
  const { creditAmount = 5000 } = params;

  try {
    const credit = await unit.createCreditAccount({
      amount: creditAmount,
      tags: { userId, purpose: 'business_credit' }
    });

    return NextResponse.json({ credit: credit.data });
  } catch (error: any) {
    console.error('Apply for credit error:', error);
    return NextResponse.json({ error: error.message || 'Failed to apply for credit' }, { status: 500 });
  }
}

async function getDebitCard(accountId: string) {
  try {
    const cards = await unit.listCards({ 
      limit: 10,
      filter: { accountId }
    });
    return NextResponse.json({ cards: cards.data });
  } catch (error: any) {
    console.error('Get card error:', error);
    return NextResponse.json({ error: error.message || 'Failed to get cards' }, { status: 500 });
  }
}

async function listBankingAccounts(userId: string) {
  const supabase = createServiceClient();
  
  const { data, error } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', userId)
    .eq('service_type', 'banking');

  if (error) {
    return NextResponse.json({ error: 'Failed to fetch accounts' }, { status: 500 });
  }

  return NextResponse.json({ accounts: data || [] });
}