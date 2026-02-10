import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, serviceType, message, website } = body;

    // Honeypot check — bots fill hidden fields
    if (website) {
      return NextResponse.json({ success: true });
    }

    // Server-side validation
    if (!name || name.trim().length < 2) {
      return NextResponse.json(
        { error: 'Name is required (min 2 characters)' },
        { status: 400 }
      );
    }

    if (!phone || !/^[\d\s\-+()]{7,20}$/.test(phone)) {
      return NextResponse.json(
        { error: 'Valid phone number is required' },
        { status: 400 }
      );
    }

    if (!serviceType) {
      return NextResponse.json(
        { error: 'Service type is required' },
        { status: 400 }
      );
    }

    const safeName = escapeHtml(String(name));
    const safePhone = escapeHtml(String(phone));
    const safeService = escapeHtml(String(serviceType));
    const safeMessage = message ? escapeHtml(String(message)) : '';

    await resend.emails.send({
      from: 'Dental Clinic Website <onboarding@resend.dev>',
      to: 'info@drmotasem.jo',
      subject: `New Lead: ${safeName} — ${safeService}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <table style="border-collapse: collapse; width: 100%;">
          <tr>
            <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Name</td>
            <td style="padding: 8px; border: 1px solid #ddd;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Phone</td>
            <td style="padding: 8px; border: 1px solid #ddd;">${safePhone}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Service</td>
            <td style="padding: 8px; border: 1px solid #ddd;">${safeService}</td>
          </tr>
          ${safeMessage ? `<tr>
            <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Message</td>
            <td style="padding: 8px; border: 1px solid #ddd;">${safeMessage}</td>
          </tr>` : ''}
        </table>
      `,
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    );
  }
}
