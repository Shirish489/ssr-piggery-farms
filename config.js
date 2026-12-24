import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

export const APP_CONFIG = {
  farmName: 'SSR Piggery Farm',
  tagline: 'Farm-Direct Hygienic Pork, Marinated Cuts & Breeding Stock',
  whatsappNumber: '916304111753', // Replace with your 12-digit WhatsApp number
  upiId: 'shirishreddy1279@ibl',          // Replace with your UPI ID for prepaid orders
  currency: '₹'
};

export const supabase = createClient(
  'https://texuuxbsegtsyjqjeswr.supabase.co',
  'sb_publishable__wYL79wz8N2i1J23sc2GCg_WaXiIwn4'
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

