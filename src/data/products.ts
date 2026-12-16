export interface Product {
  id: string;
  nameEn: string;
  nameTa: string;
  packSize: string;
  description: string;
  image: string;
}

export interface CartItemEntry {
  product: Product;
  quantity: number;
}

export const BRAND_NAME = 'Krishna Kuchela Kudil';
export const BRAND_NAME_TA = 'கிருஷ்ணா குசேலா குடில்';

/**
 * Configurable WhatsApp Business Number (country code + digits, e.g. 919876543210).
 * Override with VITE_WHATSAPP_NUMBER in environment variables or update this placeholder directly.
 */
export const WHATSAPP_BUSINESS_NUMBER: string =
  import.meta.env.VITE_WHATSAPP_NUMBER || '919442981406';

export const whatsappNumber = WHATSAPP_BUSINESS_NUMBER;

export const WHATSAPP_GREETING =
  "Hi Krishna Kuchela Kudil, I'd like to enquire about ordering aval and millet products. Please share availability and delivery details.";

export function buildWhatsAppUrl(message: string): string {
  const digits = WHATSAPP_BUSINESS_NUMBER.replace(/\D/g, '');
  if (!digits) {
    return '#contact';
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildCartWhatsAppMessage(items: CartItemEntry[]): string {
  if (items.length === 0) {
    return WHATSAPP_GREETING;
  }

  const itemLines = items.map(
    ({ product, quantity }, idx) =>
      `${idx + 1}. ${product.nameEn} (${product.nameTa}) [${product.packSize}] × ${quantity}`
  );
  const totalPacks = items.reduce((sum, item) => sum + item.quantity, 0);

  return [
    `Hi ${BRAND_NAME}, I'd like to place an order:`,
    '',
    ...itemLines,
    '',
    `Total packs: ${totalPacks}`,
    'Please confirm availability and delivery details.',
  ].join('\n');
}

export const products: Product[] = [
  {
    id: 'ragi-flakes',
    nameEn: 'Ragi Flakes',
    nameTa: 'ராகி அவல்',
    packSize: '250 g',
    description:
      'Wholesome finger millet flakes rich in calcium and fibre for quick breakfasts and snacks.',
    image: '/images/ragi-flakes.svg',
  },
  {
    id: 'pearl-flakes',
    nameEn: 'Pearl Flakes',
    nameTa: 'கம்பு அவல்',
    packSize: '250 g',
    description:
      'Lightly roasted pearl millet flakes with an earthy aroma and satisfying crunch.',
    image: '/images/pearl-flakes.svg',
  },
  {
    id: 'white-sorghum-flakes',
    nameEn: 'White Sorghum Flakes',
    nameTa: 'வெள்ளை சோள அவல்',
    packSize: '250 g',
    description:
      'Mild, crisp white jowar flakes ideal for tempering, porridge, or savoury aval.',
    image: '/images/white-sorghum-flakes.svg',
  },
  {
    id: 'red-sorghum-flakes',
    nameEn: 'Red Sorghum Flakes',
    nameTa: 'சிவப்பு சோள அவல்',
    packSize: '250 g',
    description:
      'Nutty, antioxidant-rich red jowar flakes great for sweet jaggery or spiced dishes.',
    image: '/images/red-sorghum-flakes.svg',
  },
  {
    id: 'wheat-flakes',
    nameEn: 'Wheat Flakes',
    nameTa: 'கோதுமை அவல்',
    packSize: '250 g',
    description:
      'Hearty whole-wheat flakes that cook softly for comforting morning upma and payasam.',
    image: '/images/wheat-flakes.svg',
  },
  {
    id: 'mapillai-samba-flakes',
    nameEn: 'Mapillai Samba Flakes',
    nameTa: 'மாப்பிள்ளை சம்பா அவல்',
    packSize: '250 g',
    description:
      'Traditional red heritage rice flakes prized for strength, deep flavour, and natural bran.',
    image: '/images/mapillai-samba-flakes.svg',
  },
  {
    id: 'ragi-rava',
    nameEn: 'Ragi Rava',
    nameTa: 'ராகி ரவை',
    packSize: '250 g',
    description:
      'Coarsely milled finger millet semolina suited for fluffy upma, idli, and warm porridge.',
    image: '/images/ragi-rava.svg',
  },
  {
    id: 'pearl-rava',
    nameEn: 'Pearl Rava',
    nameTa: 'கம்பு ரவை',
    packSize: '250 g',
    description:
      'Nutty pearl millet rava crafted for wholesome South Indian tiffin and khichdi.',
    image: '/images/pearl-rava.svg',
  },
  {
    id: 'karupu-kavuni-rice',
    nameEn: 'Karupu Kavuni Rice',
    nameTa: 'கருப்பு கவுணி அரிசி',
    packSize: '250 g',
    description:
      'Aromatic heirloom black rice celebrated in Tamil tradition for festive sweet and savoury bowls.',
    image: '/images/karupu-kavuni-rice.svg',
  },
  {
    id: 'foxtail-flour',
    nameEn: 'Foxtail Flour',
    nameTa: 'தினை மாவு',
    packSize: '250 g',
    description:
      'Finely ground foxtail millet flour for soft dosas, laddus, puttu, and everyday baking.',
    image: '/images/foxtail-flour.svg',
  },
];
