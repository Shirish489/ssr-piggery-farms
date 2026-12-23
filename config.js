import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

export const APP_CONFIG = {
  farmName: 'SSR Piggery Farm',
  tagline: 'Farm-Direct Hygienic Pork, Marinated Cuts & Breeding Stock',
  whatsappNumber: '91', // Replace with your 12-digit WhatsApp number
  upiId: '',          // Replace with your UPI ID for prepaid orders
  currency: '₹'
};

export const supabase = createClient(
  '',
  ''
);

export function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatMoney(amount) {
  return `${APP_CONFIG.currency}${Number(amount || 0).toFixed(2)}`;
}

