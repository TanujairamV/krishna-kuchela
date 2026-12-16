export interface Recipe {
  id: string;
  title: string;
  titleTa: string;
  prepTime: string;
  category: string;
  recommendedAval: string;
  description: string;
  image: string;
  steps: string[];
}

export const recipes: Recipe[] = [
  {
    id: 'aval-upma',
    title: 'Aval Upma',
    titleTa: 'அவல் உப்புமா',
    prepTime: '15 mins',
    category: 'Savoury Breakfast',
    recommendedAval: 'White Sorghum or Mapillai Samba Flakes',
    description:
      'Light, fluffy tempered flakes tossed with mustard seeds, curry leaves, roasted peanuts, and fresh lemon—a comforting 15-minute South Indian breakfast.',
    image: '/recipes/aval-upma.jpg',
    steps: [
      'Rinse 1.5 cups of aval gently in water, drain completely, and rest for 5 minutes until soft yet separate.',
      'Heat oil in a pan and temper mustard seeds, urad dal, chana dal, peanuts, green chillies, and curry leaves.',
      'Sauté chopped onions and a pinch of turmeric until translucent, then add salt.',
      'Fold in the softened aval, steam covered for 2 minutes on low heat, and finish with grated coconut and lemon juice.',
    ],
  },
  {
    id: 'sweet-aval',
    title: 'Sweet Aval',
    titleTa: 'இனிப்பு அவல்',
    prepTime: '10 mins',
    category: 'Traditional Sweet',
    recommendedAval: 'Mapillai Samba or Red Sorghum Flakes',
    description:
      'A temple-style festive delicacy combining softened flakes with melted jaggery syrup, freshly grated coconut, fragrant cardamom, and ghee-roasted cashews.',
    image: '/recipes/sweet-aval.jpg',
    steps: [
      'Rinse 1 cup of aval briefly and drain well; set aside for 5 minutes to turn tender.',
      'Melt 1/2 cup powdered palm or cane jaggery with 3 tablespoons water and strain to remove impurities.',
      'Simmer the jaggery syrup briefly until glossy, then stir in cardamom powder and grated fresh coconut.',
      'Toss in the softened aval and top with cashews and raisins roasted in warm ghee.',
    ],
  },
  {
    id: 'aval-cutlet',
    title: 'Aval Cutlet',
    titleTa: 'அவல் கட்லெட்',
    prepTime: '25 mins',
    category: 'Crispy Evening Tiffin',
    recommendedAval: 'Ragi or Wheat Flakes',
    description:
      'Golden, crisp-edged patties made with soaked aval, mashed potato, sweet carrots, and warm spices—wholesome and irresistible with mint chutney.',
    image: '/recipes/aval-cutlet.jpg',
    steps: [
      'Soak 1 cup of aval in water for 4 minutes, drain tightly, and mash lightly in a mixing bowl.',
      'Combine with 2 boiled mashed potatoes, finely grated carrot, chopped coriander, ginger, and green chilli.',
      'Season with garam masala, roasted cumin powder, and salt, then shape into neat round patties.',
      'Pan-sear on a lightly oiled tawa for 3–4 minutes per side until crisp and golden brown.',
    ],
  },
  {
    id: 'curd-aval',
    title: 'Curd Aval',
    titleTa: 'தயிர் அவல்',
    prepTime: '10 mins',
    category: 'Cooling Bowl',
    recommendedAval: 'White Sorghum or Pearl Flakes',
    description:
      'Velvety, probiotic-rich aval folded into thick fresh curd and finished with a crackling South Indian tadka, grated carrot, and jewel-like pomegranate.',
    image: '/recipes/curd-aval.jpg',
    steps: [
      'Rinse 1 cup of aval until soft, drain thoroughly, and cool to room temperature.',
      'Whisk 1 cup fresh thick curd with a splash of milk and salt until smooth and creamy.',
      'Mix the cooled aval into the curd along with grated carrot and finely chopped cucumber.',
      'Top with a warm tempering of mustard seeds, urad dal, dried red chilli, curry leaves, and pomegranate pearls.',
    ],
  },
  {
    id: 'aval-mixture',
    title: 'Aval Mixture',
    titleTa: 'அவல் மிக்சர்',
    prepTime: '15 mins',
    category: 'Crunchy Tea-Time Snack',
    recommendedAval: 'Pearl or Red Sorghum Flakes',
    description:
      'Crisp dry-roasted flakes tossed with golden peanuts, roasted gram dal, cashews, and fragrant curry leaves for an addictive, guilt-free jar snack.',
    image: '/recipes/aval-mixture.jpg',
    steps: [
      'Dry-roast 2 cups of aval in a heavy kadai on low flame until crisp and light, then transfer to a bowl.',
      'In 2 teaspoons of oil, crisp up peanuts, cashew halves, and roasted gram dal (pottukadalai).',
      'Add curry leaves, hing, turmeric, and mild red chilli powder until aromatic.',
      'Toss the warm spiced nuts with the roasted aval and salt; cool completely before storing airtight.',
    ],
  },
];
