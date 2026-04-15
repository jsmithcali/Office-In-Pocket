import { NextResponse } from 'next/server';
import { createServiceClient } from '@/lib/supabase';
import { verifyToken } from '@clerk/nextjs/server';

export async function POST(req: Request) {
  try {
    const body = await req.text();
    const headers = req.headers;
    
    // Verify the webhook signature in production
    // For now, just log the event
    const event = JSON.parse(body);
    const eventType = event.type;
    
    const supabase = createServiceClient();

    if (eventType === 'user.created' || eventType === 'user.updated') {
      const { id, email_addresses, first_name, last_name } = event.data;
      const primaryEmail = email_addresses?.find((e: any) => e.id === event.data.primary_email_address_id);

      await supabase
        .from('users')
        .upsert({
          id,
          email: primaryEmail?.email_address,
          full_name: `${first_name || ''} ${last_name || ''}`.trim(),
          updated_at: new Date().toISOString(),
        }, { onConflict: 'id' });
    }

    if (eventType === 'user.deleted') {
      const { id } = event.data;
      if (id) {
        await supabase
          .from('users')
          .delete()
          .eq('id', id);
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: 'Webhook failed' }, { status: 500 });
  }
}