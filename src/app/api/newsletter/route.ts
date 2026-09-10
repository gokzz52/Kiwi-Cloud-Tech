import { NextRequest, NextResponse } from 'next/server';
import { saveSubscriber } from '@/lib/inquiryStorage';
import { dispatchNewsletterNotification } from '@/lib/notifier';

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = body?.email;

    if (!email || typeof email !== 'string' || !isValidEmail(email)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const subscriber = await saveSubscriber(email);
    await dispatchNewsletterNotification(subscriber);

    return NextResponse.json({
      success: true,
      message: 'Thank you for subscribing to Kiwi Cloud Tech updates!',
      id: subscriber.id,
    });
  } catch (err: unknown) {
    console.error('[API /api/newsletter Error]', err);
    return NextResponse.json(
      { success: false, error: 'Unable to subscribe at this moment. Please try again.' },
      { status: 500 }
    );
  }
}
