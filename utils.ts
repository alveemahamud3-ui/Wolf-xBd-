import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return `৳${price.toLocaleString()} BDT`;
}

export function generateOrderId(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `WOLF-${timestamp}-${random}`;
}

export function formatWhatsAppMessage(orderData: {
  orderId: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  items: Array<{ name: string; size?: string; quantity: number; price: number }>;
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  notes?: string;
}): string {
  const itemsList = orderData.items
    .map(
      (item) =>
        `• ${item.name}${item.size ? ` (Size: ${item.size})` : ''} x${item.quantity} = ৳${(item.price * item.quantity).toLocaleString()} BDT`
    )
    .join('\n');

  return encodeURIComponent(
    `🐺 *WOLF XBD - NEW ORDER*\n\n` +
    `📦 *Order ID:* ${orderData.orderId}\n\n` +
    `👤 *Customer Details:*\n` +
    `Name: ${orderData.customerName}\n` +
    `Phone: ${orderData.phone}\n` +
    `Email: ${orderData.email}\n\n` +
    `📍 *Delivery Address:*\n` +
    `${orderData.address}\n` +
    `${orderData.city}, ${orderData.postalCode}\n` +
    `${orderData.country}\n\n` +
    `🛒 *Order Items:*\n${itemsList}\n\n` +
    `💰 *Order Summary:*\n` +
    `Subtotal: ৳${orderData.subtotal.toLocaleString()} BDT\n` +
    `Shipping: ${orderData.shipping === 0 ? 'FREE' : `৳${orderData.shipping.toLocaleString()} BDT`}\n` +
    (orderData.discount > 0 ? `Discount: -৳${orderData.discount.toLocaleString()} BDT\n` : '') +
    `*Total: ৳${orderData.total.toLocaleString()} BDT*\n\n` +
    `💳 *Payment:* Cash On Delivery\n\n` +
    (orderData.notes ? `📝 *Notes:* ${orderData.notes}\n\n` : '') +
    `Thank you for shopping with Wolf XBD! 🐺`
  );
}
