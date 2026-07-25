import { TrackingConfig } from '../types';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Creates a clean direct WhatsApp URL with custom prefilled message
 */
export function getWhatsAppUrl(
  phone: string,
  message?: string
): string {
  let cleanPhone = phone.replace(/\D/g, '');
  if (cleanPhone.length === 10 || cleanPhone.length === 11) {
    cleanPhone = '55' + cleanPhone;
  }
  const encodedMsg = encodeURIComponent(
    message || 'Olá, Dr. Fabrício. Vim pelo site e gostaria de uma orientação jurídica sobre o meu caso.'
  );
  return `https://wa.me/${cleanPhone}?text=${encodedMsg}`;
}

/**
 * Utility to fire tracking events to Google Ads, GA4, GTM, Meta Pixel
 */
export function trackConversion(
  eventName: string,
  eventCategory: string = 'conversion',
  eventLabel?: string,
  config?: Partial<TrackingConfig>
) {
  // Console log for local inspection
  console.log(`[Tracking Event fired]: ${eventName}`, {
    eventCategory,
    eventLabel,
  });

  // DataLayer Push for Google Tag Manager
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push({
      event: eventName,
      event_category: eventCategory,
      event_label: eventLabel,
      timestamp: new Date().toISOString(),
    });
  }

  // Google Analytics / Google Ads gtag
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, {
      event_category: eventCategory,
      event_label: eventLabel,
      send_to: config?.googleAdsId && config?.googleAdsLabel
        ? `${config.googleAdsId}/${config.googleAdsLabel}`
        : undefined,
    });
  }

  // Meta Pixel (Facebook Ads)
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('trackCustom', eventName, {
      category: eventCategory,
      label: eventLabel,
    });
  }
}

/**
 * Format Brazilian Phone Number in Real-time (XX) XXXXX-XXXX
 */
export function formatPhoneBR(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits ? `(${digits}` : '';
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}
