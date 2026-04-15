import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createServiceClient } from '@/lib/supabase';
import { auth } from '@clerk/nextjs/server';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-03-25.dahlia',
});

const PLAN_PRICES: Record<string, number> = {
  starter: 2900, // $29.00
  professional: 7900, // $79.00
  business: 14900, // $149.00
};

const PLAN_TEAM_ADDON = 1500; // $15/user

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const supabase = createServiceClient();
    const { data, error } = await supabase
      .from('invoices')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(10);

    if (error) {
      return NextResponse.json({ error: 'Failed to fetch invoices' }, { status: 500 });
    }

    return NextResponse.json({ invoices: data || [] });
  } catch (error) {
    console.error('Get invoices error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { planType, teamMembers = 0 } = body;

    const amount = PLAN_PRICES[planType] || PLAN_PRICES.starter;
    const teamAddon = teamMembers * PLAN_TEAM_ADDON;
    const totalAmount = amount + teamAddon;

    // Get user email for customer
    const supabase = createServiceClient();
    const { data: userData } = await supabase
      .from('users')
      .select('email, stripe_customer_id')
      .eq('id', userId)
      .single() as { data: { email: string; stripe_customer_id: string | null } | null };

    // Create or get Stripe customer
    let customerId: string | undefined;
    
    if (userData?.stripe_customer_id) {
      customerId = userData.stripe_customer_id;
    } else {
      const customer = await stripe.customers.create({
        metadata: { userId },
        email: userData?.email,
      });
      customerId = customer.id;

      // Update user with customer ID
      await supabase
        .from('users')
        .update({ stripe_customer_id: customerId })
        .eq('id', userId);
    }

    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `Office in Your Pocket - ${planType.charAt(0).toUpperCase() + planType.slice(1)} Plan`,
            },
            unit_amount: totalAmount,
            recurring: { interval: 'month' },
          },
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?canceled=true`,
      metadata: { userId, planType, teamMembers: teamMembers.toString() },
    });

    return NextResponse.json({ sessionUrl: session.url });
  } catch (error) {
    console.error('Create checkout error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}