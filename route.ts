import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { orderId, customer, items, subtotal, shipping, discount, total } = body;

    const itemsList = items
      .map(
        (item: { name: string; size?: string; quantity: number; price: number }) =>
          `- ${item.name}${item.size ? ` (Size: ${item.size})` : ''} x${item.quantity} = ৳${(item.price * item.quantity).toLocaleString()} BDT`
      )
      .join('\n');

    const emailBody = `
WOLF XBD — NEW ORDER RECEIVED
================================

Order ID: ${orderId}
Date: ${new Date().toLocaleString()}

CUSTOMER DETAILS:
Name: ${customer.name}
Phone: ${customer.phone}
Email: ${customer.email}

DELIVERY ADDRESS:
${customer.address}
${customer.city}, ${customer.postalCode}
${customer.country}

ORDER ITEMS:
${itemsList}

ORDER SUMMARY:
Subtotal: ৳${subtotal.toLocaleString()} BDT
Shipping: ${shipping === 0 ? 'FREE' : `৳${shipping.toLocaleString()} BDT`}
${discount > 0 ? `Discount: -৳${discount.toLocaleString()} BDT\n` : ''}Total: ৳${total.toLocaleString()} BDT

Payment Method: Cash On Delivery

${customer.notes ? `ORDER NOTES:\n${customer.notes}` : ''}
    `.trim();

    console.log('=== ORDER EMAIL WOULD BE SENT ===');
    console.log('To: wolfxbd.store@gmail.com');
    console.log('Subject: New Order — ' + orderId);
    console.log(emailBody);

    // In production, you would send email via nodemailer/SendGrid/etc.
    // For now we log and return success so WhatsApp handles the notification.

    return NextResponse.json({ success: true, orderId });
  } catch (error) {
    console.error('Order API error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
