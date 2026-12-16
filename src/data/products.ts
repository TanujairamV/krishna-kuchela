export interface ProductSize {
  label: string;
  price: number;
}

export interface Product {
  id: string;
  nameEn: string;
  nameTa: string;
  description: string;
  image: string;
  sizes: ProductSize[];
}

export const BRAND_NAME = 'Krishna Kuchela Kudil';
export const BRAND_NAME_TA = 'கிருஷ்ணா குசேலா குடில்';

export const whatsappNumber = '919442981406';

export const WHATSAPP_GREETING =
  "Hi Krishna Kuchela Kudil, I'd like to enquire about ordering aval and millet products. Please share availability and delivery details.";

export function buildWhatsAppUrl(message: string): string {
  const digits = whatsappNumber.replace(/\D/g, '');
  if (!digits) {
    return '#contact';
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildOrderMessage(product: Product, size: ProductSize): string {
  return `Hi ${BRAND_NAME}, I'd like to order: ${product.nameEn} (${product.nameTa}), ${size.label}, ₹${size.price}. Please confirm availability.`;
}

export const products: Product[] = [
  {
    id: 'ragi-flakes',
    nameEn: 'Ragi Flakes',
    nameTa: 'ராகி அவல்',
    description:
      'Wholesome finger millet flakes rich in calcium and fibre for quick breakfasts and snacks.',
    image: '/images/ragi-flakes.svg',
    sizes: [{ label: '250 g', price: 55 }],
  },
  {
    id: 'pearl-flakes',
    nameEn: 'Pearl Flakes',
    nameTa: 'கம்பு அவல்',
    description:
      'Lightly roasted pearl millet flakes with an earthy aroma and satisfying crunch.',
    image: '/images/pearl-flakes.svg',
    sizes: [{ label: '250 g', price: 60 }],
  },
  {
    id: 'white-sorghum-flakes',
    nameEn: 'White Sorghum Flakes',
    nameTa: 'வெள்ளை சோள அவல்',
    description:
      'Mild, crisp white jowar flakes ideal for tempering, porridge, or savoury aval.',
    image: '/images/white-sorghum-flakes.svg',
    sizes: [{ label: '250 g', price: 60 }],
  },
  {
    id: 'red-sorghum-flakes',
    nameEn: 'Red Sorghum Flakes',
    nameTa: 'சிவப்பு சோள அவல்',
    description:
      'Nutty, antioxidant-rich red jowar flakes great for sweet jaggery or spiced dishes.',
    image: '/images/red-sorghum-flakes.svg',
    sizes: [{ label: '250 g', price: 60 }],
  },
  {
    id: 'wheat-flakes',
    nameEn: 'Wheat Flakes',
    nameTa: 'கோதுமை அவல்',
    description:
      'Hearty whole-wheat flakes that cook softly for comforting morning upma and payasam.',
    image: '/images/wheat-flakes.svg',
    sizes: [{ label: '250 g', price: 55 }],
  },
  {
    id: 'mapillai-samba-flakes',
    nameEn: 'Mapillai Samba Flakes',
    nameTa: 'மாப்பிள்ளை சம்பா அவல்',
    description:
      'Traditional red heritage rice flakes prized for strength, deep flavour, and natural bran.',
    image: '/images/mapillai-samba-flakes.svg',
    sizes: [{ label: '250 g', price: 65 }],
  },
  {
    id: 'ragi-rava',
    nameEn: 'Ragi Rava',
    nameTa: 'ராகி ரவை',
    description:
      'Coarsely milled finger millet semolina suited for fluffy upma, idli, and warm porridge.',
    image: '/images/ragi-rava.svg',
    sizes: [{ label: '250 g', price: 55 }],
  },
  {
    id: 'pearl-rava',
    nameEn: 'Pearl Rava',
    nameTa: 'கம்பு ரவை',
    description:
      'Nutty pearl millet rava crafted for wholesome South Indian tiffin and khichdi.',
    image: '/images/pearl-rava.svg',
    sizes: [{ label: '250 g', price: 60 }],
  },
  {
    id: 'karupu-kavuni-rice',
    nameEn: 'Karupu Kavuni Rice',
    nameTa: 'கருப்பு கவுணி அரிசி',
    description:
      'Aromatic heirloom black rice celebrated in Tamil tradition for festive sweet and savoury bowls.',
    image: '/images/karupu-kavuni-rice.svg',
    sizes: [{ label: '250 g', price: 70 }],
  },
  {
    id: 'foxtail-flour',
    nameEn: 'Foxtail Flour',
    nameTa: 'தினை மாவு',
    description:
      'Finely ground foxtail millet flour for soft dosas, laddus, puttu, and everyday baking.',
    image: '/images/foxtail-flour.svg',
    sizes: [{ label: '250 g', price: 60 }],
  },
];
