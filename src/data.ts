import { Product, Recipe } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'heritage-idli-dosa',
    name: 'Heritage Idli & Dosa Batter',
    teluguName: 'సాంప్రదాయ ఇడ్లీ దోస పిండి',
    description: 'Our flagship stone-ground batter. Made from a carefully calibrated 4:1 ratio of Salem parboiled rice to whole white urad dal, slow-ground over granite stones to preserve wild yeast cultures.',
    ingredients: ['Salem Parboiled Gundu Rice', 'Premium De-skinned Whole Urad Dal', 'Organic Fenugreek (Vendhayam) Seeds', 'RO Purified Spring Water', 'Pure Rock Salt'],
    pricePerKg: 120,
    weightOptions: [500, 1000],
    stoneGroundHoursAgo: 4,
    freshnessGrade: 'Perfect Ferment',
    nutritionalFacts: {
      calories: 145,
      carbs: '29.8g',
      protein: '4.2g',
      fat: '0.6g'
    },
    features: [
      'Stretched naturally - no baking soda',
      'Ground using wet cold stone-grinding',
      'Provides perfect web-like crumb structure'
    ],
    imagePrompt: 'A rustic stone-ground idli dosa batter bowl on banana leaf next to traditional granite grinding tool'
  },
  {
    id: 'sprouted-ragi-batter',
    name: 'Sprouted High-Fiber Ragi Batter',
    teluguName: 'మొలకెత్తిన రాగి పిండి',
    description: 'Designed for the modern, wellness-focused kitchen. Sprouted finger millet ground with urad dal and organic brown rice offers a high-calcium, gluten-friendly superfood alternative with a deep nutty flavor.',
    ingredients: ['Sprouted Finger Millet (Ragi)', 'Organic Ponni Brown Rice', 'Premium Urad Dal', 'Fenugreek Seeds', 'RO Water', 'Salt'],
    pricePerKg: 140,
    weightOptions: [500, 1000],
    stoneGroundHoursAgo: 6,
    freshnessGrade: 'Optimal',
    nutritionalFacts: {
      calories: 135,
      carbs: '26.4g',
      protein: '5.1g',
      fat: '0.8g'
    },
    features: [
      'Sprouted for 3x bio-available Calcium',
      'Extremely rich in dietary fiber',
      'Gen-Z absolute healthy breakfast favorite'
    ],
    imagePrompt: 'Sprouted ragi millet grains and dark chocolate-brown rich batter next to crispy brown ragi crepe'
  },
  {
    id: 'fluffy-medu-vada',
    name: 'Air-Whipped Medu Vada Batter',
    teluguName: 'క్రిస్పీ మినప వడ పిండి',
    description: 'No more soggy, heavy vadas. This batter is pre-whipped in cold containers to trap millions of microscopic air pockets, ensuring a stellar crispy gold crust and cloud-soft interior.',
    ingredients: ['Water-soaked Quality Urad Dal', 'Fresh Curry Leaves', 'Crushed Whole Black Pepper', 'Finely Diced Ginger', 'Asafoetida (Hing)', 'Rock Salt'],
    pricePerKg: 160,
    weightOptions: [500],
    stoneGroundHoursAgo: 2,
    freshnessGrade: 'Optimal',
    nutritionalFacts: {
      calories: 180,
      carbs: '22.0g',
      protein: '9.8g',
      fat: '1.2g'
    },
    features: [
      'Pre-aerated for maximum fluffy rises',
      'Pre-seasoned with fresh peppercorns and curry leaves',
      'Zero fermentation required - fry immediately'
    ],
    imagePrompt: 'Thick creamy white vada batter being scooped out with golden crispy medu vadas in background'
  },
  {
    id: 'lacy-coconut-appam',
    name: 'Lacy Sweet-Tangy Appam Batter',
    teluguName: 'ఆప్పం పిండి',
    description: 'Inspired by the coastal kitchens of Kerala. Fine raw rice ground with sweet tender coconut water. It ferments into a sweet, slightly tangy batter that creates beautiful lacy margins and a fluffy cushion center.',
    ingredients: ['Premium Raw Rice (Pachai Arisi)', 'Fresh Grated Coconut', 'Tender Coconut Water', 'Organic Jaggery (touch)', 'RO Water', 'Sea Salt'],
    pricePerKg: 130,
    weightOptions: [500, 1000],
    stoneGroundHoursAgo: 5,
    freshnessGrade: 'Optimal',
    nutritionalFacts: {
      calories: 160,
      carbs: '34.2g',
      protein: '3.1g',
      fat: '1.8g'
    },
    features: [
      'Fermented with natural tender coconut water',
      'Produces thin crispy lace edges with pillow center',
      'Slightly sweet, aromatic note'
    ],
    imagePrompt: 'Lacy white appams with a soft center cooked in an iron pan on a rustic wooden backdrop'
  }
];

export const RECIPES: Recipe[] = [
  {
    id: 'classic-ghee-roast',
    name: 'The Perfect Crispy Ghee Roast',
    teluguName: 'నెయ్యి దోస',
    prepTime: '2 mins',
    cookTime: '3 mins',
    difficulty: 'Medium',
    nostalgicStory: 'Growing up on weekend mornings, the sound of the metal spatula hitting aggressive iron tawas in local military mess-halls signaled happiness. The aroma of pure ghee melting over a paper-thin circular spread is the true smell of home.',
    ammaSecret: 'Pour a splash of cold water on the tawa and wipe it off with half a cut onion before pouring each ladle. This cools the iron surface down just enough so the batter spreads uniformly without clumping up on your ladle.',
    utensilRecommentation: 'Heavy cast-iron Tawa (stay away from modern Teflon if you want those dark brown golden rings!).',
    steps: [
      {
        number: 1,
        instruction: 'Preheat your heavy cast-iron tawa on medium-high. Do the water-sizzle test: a few droplets thrown should bounce and evaporate immediately.',
        protip: 'If the tawa is too hot, the batter will stick and tear. Wipe with onion!'
      },
      {
        number: 2,
        instruction: 'Pour a generous 1.5 ladles of cold Dosa batter right into the center of the tawa.',
        protip: 'Keep the ladle steady and upright.'
      },
      {
        number: 3,
        instruction: 'Starting from the center, gently spiral the ladle outwards in wide concentric circles with minimal force. Speed is key here.',
        protip: 'Press lightly, the thinner the spread, the crispier the output.'
      },
      {
        number: 4,
        instruction: 'Drizzle 1.5 teaspoons of quality pure cow ghee all across the outer margins and some in the center. Let it sizzle on medium heat.',
        protip: 'Do not flip. Let the bottom brown up into an even, cellular copper grid.'
      },
      {
        number: 5,
        instruction: 'Once the edges begin to lift on their own and show a deep caramelized gold, roll it into a neat cone or double fold. Serve screaming hot with spicy red tomato chutney.'
      }
    ],
    baseYield: 8,
    yieldUnit: 'Dosas'
  },
  {
    id: 'jasmine-steamed-idli',
    name: 'Grandmother’s Soft Jasmine Idli',
    teluguName: 'మల్లెపూవు ఇడ్లీ',
    prepTime: '5 mins',
    cookTime: '10 mins',
    difficulty: 'Easy',
    nostalgicStory: 'Old brass idli steamers (Idli Kopparai) sitting on firewood stoves covered in pristine wet cotton fabric created idlis so fluffy you could press them like feathers. We mimic that standard strictly by ensuring our urad dal is ground in highly aerating wet granite stones.',
    ammaSecret: 'Never mix the fermented batter too aggressively. It knocks out the natural carbon dioxide bubbles built by our wild lactobacillus. Gently fold from the bottom side in one direction only.',
    utensilRecommentation: 'Traditional steamed steamer pot with clean, unbleached wet muslin/cotton cloth liner.',
    steps: [
      {
        number: 1,
        instruction: 'Add 2 cups of water to the base of your idli cooker/steamer and bring it to a rolling boil over high heat first.',
        protip: 'Steaming must happen on high pressure.'
      },
      {
        number: 2,
        instruction: 'Dampen your pristine cotton idli cloth and spread it smoothly over the idli plates.',
        protip: 'A dry cloth will stick to the idlis, ruining their smooth skins!'
      },
      {
        number: 3,
        instruction: 'Gently ladle your well-aerated, rested Pasumi Idli batter into each mould. Do not overfill; leave 10% space for the rising cloud.',
        protip: 'Double check: your batter should feel light as mousse.'
      },
      {
        number: 4,
        instruction: 'Close the lid and steam on High heat for precisely 9 minutes. Turn off the flame and sit quietly for 2 minutes to let the steam stabilize.',
        protip: 'Do not lift the lid immediately!'
      },
      {
        number: 5,
        instruction: 'Invert the plate onto a clean banana leaf or plate. Sprinkle a tiny splash of cold water over the back of the cloth, and gently peel the cloth. Your smooth, pillow-soft jasmine idlis are ready. Season with spicy sesame gun-powder (podi) and hot gingelly oil.'
      }
    ],
    baseYield: 12,
    yieldUnit: 'Idlis'
  },
  {
    id: 'lacy-crisp-appam',
    name: 'Kerala Lacy-Hopper Appam',
    teluguName: 'కేరళ ఆప్పం',
    prepTime: '2 mins',
    cookTime: '3 mins',
    difficulty: 'Medium',
    nostalgicStory: 'Appams are magic. Walking past bakeries in Malabar, you will smell the fermenting coconut yeast. The extreme outer edge is crisp like caramel parchment, yet the core is thick, moist and sweet, soaked with warm sweet spiced coconut milk.',
    ammaSecret: 'Ensure your appam chatti (kadai) is seasoned well with oil. Do not use a flat spatula to take it out. Once done, let it slip out of the pan naturally.',
    utensilRecommentation: 'Deep curved non-stick or pre-seasoned cast-iron Appam Chatti (small deep wok with side handles).',
    steps: [
      {
        number: 1,
        instruction: 'Place your Appam Chatti on medium heat. It should get warm but not smoking hot.',
        protip: 'If too hot, the batter will stick and you cannot swirl it.'
      },
      {
        number: 2,
        instruction: 'Pour 1 big ladle of slightly sweet Pasumi Appam batter directly into the center.',
        protip: 'The batter should be slightly thin, resembling light cream.'
      },
      {
        number: 3,
        instruction: 'Immediately pick up the chatti by both handles and swirl the pan in a graceful, complete circle to distribute the batter along the upper walls.',
        protip: 'Let the remaining excess batter pool naturally in the thick bottom.'
      },
      {
        number: 4,
        instruction: 'Cover with a dome lid. Cook on medium-low flame for precisely 2 to 3 minutes without opening.',
        protip: 'The steam trapped inside cooks the thick center soft while dry air crisps the edges.'
      },
      {
        number: 5,
        instruction: 'Remove the lid. Once you see the thin lace margins turning beautiful amber brown and separating slightly from the pan, turn it off. Carefully slide it onto a plate. Pour sweet coconut milk mixed with a pinch of cardamom, or enjoy with spicy stew.'
      }
    ],
    baseYield: 10,
    yieldUnit: 'Appams'
  },
  {
    id: 'hotel-style-medu-vada',
    name: 'Gold-Crusted Golden Medu Vada',
    teluguName: 'మినప వడ',
    prepTime: '10 mins',
    cookTime: '15 mins',
    difficulty: 'Grandmother Level',
    nostalgicStory: 'An aesthetic tea-stall staple. The sound of boiling oil cracking as fresh vada batter gets introduced, accompanied by fresh cardamom chai. It has crisp pepper, onion-curry aroma, and a satisfying crunch.',
    ammaSecret: 'Dip your hands in cold water before touching the batter. This ensures the urad dal paste, which is incredibly sticky, slides off smoothly into the frying oil without changing shape.',
    utensilRecommentation: 'Deep frying steel Kadai with heat-retaining peanut or rice-bran oil.',
    steps: [
      {
        number: 1,
        instruction: 'Heat deep oil in a heavy bottom kadai on medium heat. The oil is ready when a small piece of batter rises to the surface immediately with steady bubbles.',
        protip: 'Low heat makes vadas oil-logged; extremely high heat burns outside while keeping raw inside.'
      },
      {
        number: 2,
        instruction: 'Moisten your right hand with cold water. Scoop a lemon-sized portion of the pre-whipped cold Wada batter.',
        protip: 'Treat the batter gently to preserve the fluffy volume.'
      },
      {
        number: 3,
        instruction: 'Gently flatten it slightly over your wet palm, and use your thumb to poke a perfect clean hole right in the center, shaping it into a donut.',
        protip: 'Keep fingers wet so it slides.'
      },
      {
        number: 4,
        instruction: 'Carefully slide the vada into hot oil. Repeat for 3-4 vadas per batch.',
        protip: 'Do not crowd the pan, otherwise oil temp drops.'
      },
      {
        number: 5,
        instruction: 'Fry on medium heat. Flip halfway once golden. Wait till they turn deep golden-brown with a classic sizzling crackle. Drain on paper towels and pair with hot sambar and fresh coconut chutney.'
      }
    ],
    baseYield: 10,
    yieldUnit: 'Vadas'
  }
];

export const NOSTALGI_TRIVIA = [
  {
    title: "The Granite Wet Grinder",
    description: "Unlike modern blade blenders which rotate up to 18,000 RPM and instantly heat up the batter (killing wild healthy bacteria), our traditional wet grinders rotate at a mere 120 RPM. This zero-heat method keeps the batter alive, giving you the classic, aromatic fermentation pocket crumb.",
    accent: "120 RPM Stone Grind"
  },
  {
    title: "The 1.5% Vendhayam",
    description: "Fenugreek is the secret stabilizer of South Indian crepes. Just a handful of soaked fenugreek seeds ground with rice produces mucilage which creates elastic batter bubbles, keeping the dosa crisp on the rim but retaining moisture to keep it beautifully tender.",
    accent: "Digestive Coolant"
  },
  {
    title: "Live Bacteria Flora",
    description: "Authentic South Indian batter is a miracle of natural food-science. The primary fermentation is driven by wild strains of Leuconostoc mesenteroides and Lactobacillus, which produce lactic acid, carbonic gas, and vitamin B12. Zero commercial yeast is ever introduced.",
    accent: "100% Probiotic"
  }
];
