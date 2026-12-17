import type { Localized } from '../i18n/translations';

export interface Recipe {
  id: string;
  title: Localized;
  prepTime: Localized;
  category: Localized;
  recommendedAval: Localized;
  intro: Localized;
  image: string;
  steps: Localized[];
}

export const recipes: Recipe[] = [
  {
    id: 'aval-upma',
    title: { en: 'Aval Upma', ta: 'அவல் உப்புமா' },
    prepTime: { en: '15 mins', ta: '15 நிமிடங்கள்' },
    category: { en: 'Savoury Breakfast', ta: 'காரமான காலை உணவு' },
    recommendedAval: {
      en: 'White Sorghum or Mapillai Samba Flakes',
      ta: 'வெள்ளைச் சோள அவல் அல்லது மாப்பிள்ளை சம்பா அவல்',
    },
    intro: {
      en: 'Light, fluffy tempered flakes tossed with mustard seeds, curry leaves, roasted peanuts, and fresh lemon—a comforting 15-minute South Indian breakfast.',
      ta: 'கடுகு, கறிவேப்பிலை, வறுத்த வேர்க்கடலை, எலுமிச்சை சேர்த்த மணமான அவல் உப்புமா. 15 நிமிடத்தில் செய்யக்கூடிய தென்னிந்திய காலை உணவு.',
    },
    image: '/recipes/aval-upma.jpg',
    steps: [
      {
        en: 'Rinse 1.5 cups of aval gently in water, drain completely, and rest for 5 minutes until soft yet separate.',
        ta: 'ஒன்றரை கப் அவலை மெதுவாகக் கழுவி, தண்ணீரை முழுவதும் வடித்துவிட்டு 5 நிமிடம் ஊறவிடுங்கள். அவல் மென்மையாக இருக்கட்டும்; ஒன்றோடொன்று ஒட்ட வேண்டாம்.',
      },
      {
        en: 'Heat oil in a pan and temper mustard seeds, urad dal, chana dal, peanuts, green chillies, and curry leaves.',
        ta: 'வாணலியில் எண்ணெய் சூடாக்கி கடுகு, உளுந்து, கடலைப்பருப்பு, வேர்க்கடலை, பச்சை மிளகாய், கறிவேப்பிலை சேர்த்துத் தாளிக்கவும்.',
      },
      {
        en: 'Sauté chopped onions and a pinch of turmeric until translucent, then add salt.',
        ta: 'நறுக்கிய வெங்காயம், சிறிது மஞ்சள் சேர்த்து வதக்கி, வெங்காயம் மென்மையானதும் உப்பு சேர்க்கவும்.',
      },
      {
        en: 'Fold in the softened aval, steam covered for 2 minutes on low heat, and finish with grated coconut and lemon juice.',
        ta: 'ஊறிய அவலைச் சேர்த்து மெதுவான தீயில் மூடி 2 நிமிடம் வேகவிடுங்கள். கடைசியில் தேங்காய்த் துருவலும் எலுமிச்சைச் சாறும் சேர்க்கவும்.',
      },
    ],
  },
  {
    id: 'sweet-aval',
    title: { en: 'Sweet Aval', ta: 'இனிப்பு அவல்' },
    prepTime: { en: '10 mins', ta: '10 நிமிடங்கள்' },
    category: { en: 'Traditional Sweet', ta: 'பாரம்பரிய இனிப்பு' },
    recommendedAval: {
      en: 'Mapillai Samba or Red Sorghum Flakes',
      ta: 'மாப்பிள்ளை சம்பா அவல் அல்லது சிவப்பு சோள அவல்',
    },
    intro: {
      en: 'A temple-style festive delicacy combining softened flakes with melted jaggery syrup, freshly grated coconut, fragrant cardamom, and ghee-roasted cashews.',
      ta: 'மென்மையான அவலுடன் வெல்லப்பாகு, தேங்காய்த் துருவல், ஏலக்காய், நெய்யில் வறுத்த முந்திரி சேர்த்த கோவில் பாணி இனிப்பு.',
    },
    image: '/recipes/sweet-aval.jpg',
    steps: [
      {
        en: 'Rinse 1 cup of aval briefly and drain well; set aside for 5 minutes to turn tender.',
        ta: 'ஒரு கப் அவலை விரைவாகக் கழுவி நன்றாக வடிக்கவும். 5 நிமிடம் ஊறவிட்டு மென்மையாக்கவும்.',
      },
      {
        en: 'Melt 1/2 cup powdered palm or cane jaggery with 3 tablespoons water and strain to remove impurities.',
        ta: 'அரை கப் பனங்கட்டி அல்லது கரும்பு வெல்லத்துடன் 3 மேசைக்கரண்டி தண்ணீர் சேர்த்துக் கரைத்து வடிகட்டவும்.',
      },
      {
        en: 'Simmer the jaggery syrup briefly until glossy, then stir in cardamom powder and grated fresh coconut.',
        ta: 'வெல்லப்பாகை சிறிது நேரம் கொதிக்கவிட்டு, ஏலக்காய்த்தூள், புதுத் தேங்காய்த் துருவல் சேர்த்துக் கிளறவும்.',
      },
      {
        en: 'Toss in the softened aval and top with cashews and raisins roasted in warm ghee.',
        ta: 'ஊறிய அவலைச் சேர்த்துக் கிளறி, நெய்யில் வறுத்த முந்திரி, திராட்சையை மேலே தூவிப் பரிமாறவும்.',
      },
    ],
  },
  {
    id: 'aval-cutlet',
    title: { en: 'Aval Cutlet', ta: 'அவல் கட்லெட்' },
    prepTime: { en: '25 mins', ta: '25 நிமிடங்கள்' },
    category: { en: 'Crispy Evening Tiffin', ta: 'மொறுமொறு மாலைச் சிற்றுண்டி' },
    recommendedAval: {
      en: 'Ragi or Wheat Flakes',
      ta: 'ராகி அவல் அல்லது கோதுமை அவல்',
    },
    intro: {
      en: 'Golden, crisp-edged patties made with soaked aval, mashed potato, sweet carrots, and warm spices—wholesome and irresistible with mint chutney.',
      ta: 'ஊறவைத்த அவல், உருளைக்கிழங்கு, கேரட், மணமுள்ள மசாலா சேர்த்த பொன்னிறக் கட்லெட். புதினா சட்னியுடன் சுவையாக இருக்கும்.',
    },
    image: '/recipes/aval-cutlet.jpg',
    steps: [
      {
        en: 'Soak 1 cup of aval in water for 4 minutes, drain tightly, and mash lightly in a mixing bowl.',
        ta: 'ஒரு கப் அவலைத் தண்ணீரில் 4 நிமிடம் ஊறவைத்து, நன்றாக வடித்து ஒரு பாத்திரத்தில் லேசாக மசிக்கவும்.',
      },
      {
        en: 'Combine with 2 boiled mashed potatoes, finely grated carrot, chopped coriander, ginger, and green chilli.',
        ta: 'இரண்டு வேகவைத்து மசித்த உருளைக்கிழங்கு, துருவிய கேரட், நறுக்கிய கொத்தமல்லி, இஞ்சி, பச்சை மிளகாய் சேர்த்துக் கலக்கவும்.',
      },
      {
        en: 'Season with garam masala, roasted cumin powder, and salt, then shape into neat round patties.',
        ta: 'கரம் மசாலா, வறுத்த சீரகத்தூள், உப்பு சேர்த்துக் கலந்து வட்டமான தட்டைகளாகத் தட்டவும்.',
      },
      {
        en: 'Pan-sear on a lightly oiled tawa for 3–4 minutes per side until crisp and golden brown.',
        ta: 'தோசைக்கல்லில் சிறிது எண்ணெய் தடவி, ஒவ்வொரு பக்கமும் 3–4 நிமிடம் பொன்னிறமாகவும் மொறுமொறுப்பாகவும் சுட்டெடுக்கவும்.',
      },
    ],
  },
  {
    id: 'curd-aval',
    title: { en: 'Curd Aval', ta: 'தயிர் அவல்' },
    prepTime: { en: '10 mins', ta: '10 நிமிடங்கள்' },
    category: { en: 'Cooling Bowl', ta: 'குளிர்ச்சியான உணவு' },
    recommendedAval: {
      en: 'White Sorghum or Pearl Flakes',
      ta: 'வெள்ளைச் சோள அவல் அல்லது கம்பு அவல்',
    },
    intro: {
      en: 'Velvety, probiotic-rich aval folded into thick fresh curd and finished with a crackling South Indian tadka, grated carrot, and jewel-like pomegranate.',
      ta: 'கெட்டித் தயிரில் கலந்த மென்மையான அவலுடன் தென்னிந்திய தாளிப்பு, கேரட், மாதுளை சேர்த்த குளிர்ச்சியான உணவு.',
    },
    image: '/recipes/curd-aval.jpg',
    steps: [
      {
        en: 'Rinse 1 cup of aval until soft, drain thoroughly, and cool to room temperature.',
        ta: 'ஒரு கப் அவலை மென்மையாகும் வரை கழுவி, நன்றாக வடித்து ஆறவிடுங்கள்.',
      },
      {
        en: 'Whisk 1 cup fresh thick curd with a splash of milk and salt until smooth and creamy.',
        ta: 'ஒரு கப் கெட்டித் தயிருடன் சிறிது பால், உப்பு சேர்த்து கட்டியில்லாமல் நன்றாகக் கலக்கவும்.',
      },
      {
        en: 'Mix the cooled aval into the curd along with grated carrot and finely chopped cucumber.',
        ta: 'ஆறிய அவலைத் தயிரில் சேர்த்து, துருவிய கேரட், பொடியாக நறுக்கிய வெள்ளரிக்காய் சேர்த்துக் கலக்கவும்.',
      },
      {
        en: 'Top with a warm tempering of mustard seeds, urad dal, dried red chilli, curry leaves, and pomegranate pearls.',
        ta: 'கடுகு, உளுந்து, காய்ந்த மிளகாய், கறிவேப்பிலை சேர்த்துத் தாளித்து மேலே ஊற்றவும். மாதுளை முத்துகளைத் தூவி பரிமாறவும்.',
      },
    ],
  },
  {
    id: 'aval-mixture',
    title: { en: 'Aval Mixture', ta: 'அவல் மிக்சர்' },
    prepTime: { en: '15 mins', ta: '15 நிமிடங்கள்' },
    category: { en: 'Crunchy Tea-Time Snack', ta: 'மொறுமொறுப்பான மாலைச் சிற்றுண்டி' },
    recommendedAval: {
      en: 'Pearl or Red Sorghum Flakes',
      ta: 'கம்பு அவல் அல்லது சிவப்பு சோள அவல்',
    },
    intro: {
      en: 'Crisp dry-roasted flakes tossed with golden peanuts, roasted gram dal, cashews, and fragrant curry leaves for an addictive, guilt-free jar snack.',
      ta: 'உலர் வறுத்த அவலுடன் வேர்க்கடலை, பொட்டுக்கடலை, முந்திரி, கறிவேப்பிலை சேர்த்த மொறுமொறு சிற்றுண்டி. கண்ணாடிப் புட்டியில் வைத்துச் சாப்பிடலாம்.',
    },
    image: '/recipes/aval-mixture.jpg',
    steps: [
      {
        en: 'Dry-roast 2 cups of aval in a heavy kadai on low flame until crisp and light, then transfer to a bowl.',
        ta: 'அடிகனமான வாணலியில் இரண்டு கப் அவலைக் குறைந்த தீயில் மொறுமொறுப்பாகும் வரை வறுத்துப் பாத்திரத்தில் எடுத்து வைக்கவும்.',
      },
      {
        en: 'In 2 teaspoons of oil, crisp up peanuts, cashew halves, and roasted gram dal (pottukadalai).',
        ta: 'இரண்டு தேக்கரண்டி எண்ணெயில் வேர்க்கடலை, முந்திரிப் பருப்பு, பொட்டுக்கடலையை மொறுமொறுப்பாக வறுக்கவும்.',
      },
      {
        en: 'Add curry leaves, hing, turmeric, and mild red chilli powder until aromatic.',
        ta: 'கறிவேப்பிலை, பெருங்காயம், மஞ்சள், மிளகாய்த்தூள் சேர்த்து மணம் வரும் வரை வதக்கவும்.',
      },
      {
        en: 'Toss the warm spiced nuts with the roasted aval and salt; cool completely before storing airtight.',
        ta: 'வறுத்த அவல், உப்பு சேர்த்துக் கிளறி ஆறவிடுங்கள். முழுவதும் ஆறிய பிறகு காற்றுப் புகாத டப்பாவில் வைக்கவும்.',
      },
    ],
  },
];
