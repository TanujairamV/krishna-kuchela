import type { Language } from '../i18n/LanguageContext';
import { translations } from '../i18n/translations';
import type { Localized } from '../i18n/translations';

export interface Product {
  id: string;
  name: Localized;
  packSize: Localized;
  price: number;
  description: Localized;
  image: string;
}

export interface CartItemEntry {
  product: Product;
  quantity: number;
}

export const BRAND_NAME = 'Krishna Kuchela Kudil';
export const BRAND_NAME_TA = 'கிருஷ்ண குசேலா குடில்';
export const STORE_LOCATION_URL = 'https://maps.app.goo.gl/SKyLFZbdknKq6oq99';
export const DEFAULT_PRODUCT_PRICE = 40;

/**
 * Configurable WhatsApp Business Number (country code + digits, e.g. 919876543210).
 * Override with VITE_WHATSAPP_NUMBER in environment variables or update this placeholder directly.
 */
export const WHATSAPP_BUSINESS_NUMBER: string =
  import.meta.env.VITE_WHATSAPP_NUMBER || '919442981406';

export const whatsappNumber = WHATSAPP_BUSINESS_NUMBER;

export function buildWhatsAppUrl(message: string): string {
  const digits = WHATSAPP_BUSINESS_NUMBER.replace(/\D/g, '');
  if (!digits) {
    return '#contact';
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildCartWhatsAppMessage(
  items: CartItemEntry[],
  lang: Language = 'en'
): string {
  if (items.length === 0) {
    return translations.greeting[lang];
  }

  const itemLines = items.map(
    ({ product, quantity }, idx) =>
      `${idx + 1}. ${product.name.en} (${product.name.ta}) [${product.packSize[lang]}] × ${quantity} — ₹${product.price * quantity}`
  );
  const totalPacks = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return [
    translations.orderMessageIntro[lang],
    '',
    ...itemLines,
    '',
    translations.orderMessageTotal[lang].replace('{{count}}', String(totalPacks)),
    translations.orderMessageAmount[lang].replace('{{amount}}', String(totalPrice)),
    translations.orderMessageConfirm[lang],
  ].join('\n');
}

function requireTranslations() {
  return {
    translations: {
      greeting: {
        en: "Hi Krishna Kuchela Kudil, I'd like to enquire about ordering aval and millet products. Please share availability and delivery details.",
        ta: 'வணக்கம் கிருஷ்ண குசேலா குடில், அவல் மற்றும் சிறுதானியப் பொருட்களை ஆர்டர் செய்ய விரும்புகிறேன். கிடைக்கும் பொருட்கள், விநியோக விவரங்களைச் சொல்லுங்கள்.',
      },
      orderMessageIntro: {
        en: "Hi Krishna Kuchela Kudil, I'd like to place an order:",
        ta: 'வணக்கம் கிருஷ்ண குசேலா குடில், இந்தப் பொருட்களை ஆர்டர் செய்ய விரும்புகிறேன்:',
      },
      orderMessageTotal: {
        en: 'Total packs: {{count}}',
        ta: 'மொத்தப் பொட்டலங்கள்: {{count}}',
      },
      orderMessageConfirm: {
        en: 'Please confirm availability and delivery details.',
        ta: 'பொருட்கள் கிடைப்பதையும் விநியோக விவரங்களையும் உறுதிசெய்யுங்கள்.',
      },
    },
  };
}

export const products: Product[] = [
  {
    id: 'ragi-flakes',
    name: { en: 'Ragi Flakes', ta: 'ராகி அவல்' },
    packSize: { en: '250 g', ta: '250 கி' },
    price: 40,
    description: {
      en: 'Wholesome finger millet flakes rich in calcium and fibre for quick breakfasts and snacks.',
      ta: 'கால்சியமும் நார்ச்சத்தும் நிறைந்த கேழ்வரகு அவல். காலை உணவாகவும் சிற்றுண்டியாகவும் எளிதில் செய்யலாம்.',
    },
    image: '/images/ragi-flakes.jpeg',
  },
  {
    id: 'pearl-flakes',
    name: { en: 'Pearl Flakes', ta: 'கம்பு அவல்' },
    packSize: { en: '250 g', ta: '250 கி' },
    price: 40,
    description: {
      en: 'Lightly roasted pearl millet flakes with an earthy aroma and satisfying crunch.',
      ta: 'லேசாக வறுத்த கம்பு அவல். மண் மணத்துடன் மொறுமொறுப்பாக இருக்கும்.',
    },
    image: '/images/pearl-flakes.jpeg',
  },
  {
    id: 'white-sorghum-flakes',
    name: { en: 'White Sorghum Flakes', ta: 'வெள்ளை சோள அவல்' },
    packSize: { en: '250 g', ta: '250 கி' },
    price: 40,
    description: {
      en: 'Mild, crisp white jowar flakes ideal for tempering, porridge, or savoury aval.',
      ta: 'மென்மையான சுவையும் மொறுமொறுப்பும் கொண்ட வெள்ளைச் சோள அவல். உப்புமா, கஞ்சி செய்ய ஏற்றது.',
    },
    image: '/images/white-sorghum-flakes.jpeg',
  },
  {
    id: 'red-sorghum-flakes',
    name: { en: 'Red Sorghum Flakes', ta: 'சிவப்பு சோள அவல்' },
    packSize: { en: '250 g', ta: '250 கி' },
    price: 40,
    description: {
      en: 'Nutty, antioxidant-rich red jowar flakes great for sweet jaggery or spiced dishes.',
      ta: 'சத்துகள் நிறைந்த சிவப்பு சோள அவல். வெல்லம் சேர்த்தும் காரமாகவும் செய்து சாப்பிடலாம்.',
    },
    image: '/images/red-sorghum-flakes.jpeg',
  },
  {
    id: 'wheat-flakes',
    name: { en: 'Wheat Flakes', ta: 'கோதுமை அவல்' },
    packSize: { en: '250 g', ta: '250 கி' },
    price: 40,
    description: {
      en: 'Hearty whole-wheat flakes that cook softly for comforting morning upma and payasam.',
      ta: 'முழுக் கோதுமையில் செய்த அவல். மென்மையாக வேகும்; உப்புமா, பாயசம் செய்யலாம்.',
    },
    image: '/images/wheat-flakes.jpeg',
  },
  {
    id: 'mapillai-samba-flakes',
    name: { en: 'Mapillai Samba Flakes', ta: 'மாப்பிள்ளை சம்பா அவல்' },
    packSize: { en: '250 g', ta: '250 கி' },
    price: 40,
    description: {
      en: 'Traditional red heritage rice flakes prized for strength, deep flavour, and natural bran.',
      ta: 'பாரம்பரிய மாப்பிள்ளை சம்பா நெல்லில் செய்த அவல். செறிவான சுவையும் இயற்கையான தவிடும் கொண்டது.',
    },
    image: '/images/mapillai-samba-flakes.jpeg',
  },
  {
    id: 'ragi-rava',
    name: { en: 'Ragi Rava', ta: 'ராகி ரவை' },
    packSize: { en: '250 g', ta: '250 கி' },
    price: 40,
    description: {
      en: 'Coarsely milled finger millet semolina suited for fluffy upma, idli, and warm porridge.',
      ta: 'கேழ்வரகைச் சற்று கொரகொரப்பாக அரைத்த ரவை. உப்புமா, இட்லி, கஞ்சி செய்யலாம்.',
    },
    image: '/images/ragi-rava.jpeg',
  },
  {
    id: 'pearl-rava',
    name: { en: 'Pearl Rava', ta: 'கம்பு ரவை' },
    packSize: { en: '250 g', ta: '250 கி' },
    price: 40,
    description: {
      en: 'Nutty pearl millet rava crafted for wholesome South Indian tiffin and khichdi.',
      ta: 'மணமுள்ள கம்பு ரவை. சத்தான சிற்றுண்டி, கிச்சடி செய்ய ஏற்றது.',
    },
    image: '/images/pearl-rava.jpeg',
  },
  {
    id: 'karupu-kavuni-rice',
    name: { en: 'Karupu Kavuni Rice', ta: 'கருப்பு கவுணி அரிசி' },
    packSize: { en: '250 g', ta: '250 கி' },
    price: 40,
    description: {
      en: 'Aromatic heirloom black rice celebrated in Tamil tradition for festive sweet and savoury bowls.',
      ta: 'மரபுவழி கருப்பு கவுணி அரிசி. மணமும் சுவையும் நிறைந்தது; இனிப்பு, கார உணவுகள் செய்யலாம்.',
    },
    image: '/images/karupu-kavuni-rice.jpeg',
  },
  {
    id: 'foxtail-flour',
    name: { en: 'Foxtail Flour', ta: 'தினை மாவு' },
    packSize: { en: '250 g', ta: '250 கி' },
    price: 40,
    description: {
      en: 'Finely ground foxtail millet flour for soft dosas, laddus, puttu, and everyday baking.',
      ta: 'மென்மையாக அரைத்த தினை மாவு. தோசை, லட்டு, புட்டு மற்றும் பலகாரங்கள் செய்யலாம்.',
    },
    image: '/images/foxtail-flour.jpeg',
  },
];
