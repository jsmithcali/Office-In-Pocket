// Unit Banking API Client
// Since unit-sdk doesn't have TypeScript types, we use the REST API directly

const UNIT_API_URL = process.env.UNIT_ENVIRONMENT === 'live'
  ? 'https://api.unit.co'
  : 'https://api.s.unit.sh';

const UNIT_API_KEY = process.env.UNIT_API_KEY || '';

interface UnitResponse {
  data: any;
  meta?: any;
}

export async function unitRequest<T = any>(
  endpoint: string,
  method: string = 'GET',
  body?: any
): Promise<T> {
  const response = await fetch(`${UNIT_API_URL}${endpoint}`, {
    method,
    headers: {
      'Content-Type': 'application/vnd.api+json',
      'Authorization': `Bearer ${UNIT_API_KEY}`,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.errors?.[0]?.title || 'Unit API error');
  }

  return response.json();
}

export async function createBusinessCustomer(params: {
  bankName?: string;
  businessName: string;
  address: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  ein: string;
  businessVertical?: string;
  phone: { countryCode: string; number: string };
  tags?: Record<string, string>;
}): Promise<UnitResponse> {
  return unitRequest('/customers', 'POST', {
    data: {
      type: 'businessWalletCustomer',
      attributes: params,
    },
  });
}

export async function createDepositAccount(
  customerId: string,
  params: {
    depositProduct?: string;
    tags?: Record<string, string>;
  }
): Promise<UnitResponse> {
  return unitRequest('/accounts', 'POST', {
    data: {
      type: 'depositAccount',
      attributes: {
        depositProduct: params.depositProduct || 'checking',
        tags: params.tags,
      },
      relationships: {
        customer: {
          type: 'customer',
          id: customerId,
        },
      },
    },
  });
}

export async function getAccount(accountId: string): Promise<UnitResponse> {
  return unitRequest(`/accounts/${accountId}`);
}

export async function getBalance(accountId: string): Promise<UnitResponse> {
  return unitRequest(`/accounts/${accountId}/balance`);
}

export async function listCards(params: {
  limit?: number;
  filter?: { accountId: string };
}): Promise<UnitResponse> {
  const query = new URLSearchParams();
  if (params.limit) query.set('page[limit]', params.limit.toString());
  if (params.filter?.accountId) query.set('filter[accountId]', params.filter.accountId);
  
  return unitRequest(`/cards?${query.toString()}`);
}

export async function createCreditAccount(params: {
  amount: number;
  tags?: Record<string, string>;
}): Promise<UnitResponse> {
  return unitRequest('/credits', 'POST', {
    data: {
      type: 'creditAccount',
      attributes: {
        amount: params.amount,
        tags: params.tags,
      },
    },
  });
}

export async function getCreditAccount(creditId: string): Promise<UnitResponse> {
  return unitRequest(`/credits/${creditId}`);
}