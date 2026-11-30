import { formatFermentDays, hours, type FermentDays } from '../domain/fermentDays'

export interface Drink {
  id: string
  name: string
  origin: string
  emoji: string
  desc: string
  tags: [string, string]
  cardType: 'drink'
  fermentationMethod: {
    name: string
    starterCulture: string
    base: string
    sugarAmount: string
    notes: string
  }
  fermentReason: string
  suggestedFlavoring: string[]
  timeline: string
  days: FermentDays
  proTip: string
  healthBenefits: string[]
}

type RawDrink = Omit<Drink, 'tags'> & { tag: string }

const RAW_DRINKS: RawDrink[] = [
  {
    id: 'kombucha',
    name: 'Kombucha',
    origin: 'China / Russia',
    emoji: '🍵',
    desc: 'Fermented sweet tea with a living SCOBY. Tangy, effervescent, and endlessly customizable with second-fermentation flavors.',
    tag: 'SCOBY',
    cardType: 'drink',
    fermentationMethod: {
      name: 'SCOBY Fermentation',
      starterCulture: 'SCOBY + 10% starter kombucha',
      base: '1L brewed black or green tea',
      sugarAmount: '70g cane sugar per liter',
      notes: 'Keep covered with breathable cloth. Second ferment bottled with fruit juice for natural carbonation.',
    },
    fermentReason: 'The SCOBY (Symbiotic Culture of Bacteria and Yeast) consumes sugar and tea, producing organic acids, B vitamins, and natural carbonation over 7–14 days.',
    suggestedFlavoring: ['ginger', 'lemon', 'raspberry', 'mango', 'turmeric', 'blueberry'],
    timeline: 'First ferment: 7–14 days at room temperature. Second ferment for fizz: 2–3 more days sealed in bottles.',
    days: { min: 7, max: 14 },
    proTip: 'Save 10% of each batch as starter for your next brew. Taste daily — the longer it ferments, the more tart and less sweet it becomes.',
    healthBenefits: [
      'Rich in beneficial bacteria and organic acids',
      'Contains B vitamins including B1, B6, and B12',
      'May support liver health and detoxification',
      'Natural carbonation aids digestion',
      'Contains antioxidants from tea',
    ],
  },
  {
    id: 'water-kefir',
    name: 'Water Kefir',
    origin: 'Mexico / Caucasus',
    emoji: '💧',
    desc: 'Crystal-clear kefir grains transform sugar water into a light, naturally fizzy probiotic drink. Dairy-free and endlessly refreshing.',
    tag: 'kefir grains',
    cardType: 'drink',
    fermentationMethod: {
      name: 'Grain Fermentation',
      starterCulture: 'Water kefir grains',
      base: '1L non-chlorinated water',
      sugarAmount: '60g cane sugar per liter',
      notes: 'Add a pinch of mineral-rich ingredient (molasses, mineral water) to keep grains healthy. Rinse grains between batches.',
    },
    fermentReason: 'Water kefir grains host 10–15 species of bacteria and yeast that metabolize sugar into lactic acid and CO₂, creating a probiotic-rich, lightly sparkling drink.',
    suggestedFlavoring: ['lemon', 'ginger', 'coconut water', 'grape juice', 'cherry', 'hibiscus'],
    timeline: 'Primary ferment: 2–3 days. Second ferment with juice bottled: 1–2 more days.',
    days: { min: 2, max: 3 },
    proTip: 'Water kefir grains multiply over time — share extras with friends or blend into smoothies for a probiotic boost.',
    healthBenefits: [
      'Contains up to 30 different strains of beneficial bacteria',
      'Dairy-free probiotic option suitable for vegans',
      'May improve immune function',
      'Helps balance the gut microbiome',
      'Very low in residual sugar after full fermentation',
    ],
  },
  {
    id: 'tepache',
    name: 'Tepache',
    origin: 'Mexico',
    emoji: '🍍',
    desc: 'A Mexican pineapple ferment made from fruit rinds and piloncillo. Tropical, lightly spiced, and naturally bubbly in just 2–3 days.',
    tag: 'wild ferment',
    cardType: 'drink',
    fermentationMethod: {
      name: 'Wild Fermentation',
      starterCulture: 'Wild yeast on pineapple skin',
      base: '2L water per pineapple rind and core',
      sugarAmount: '200g piloncillo or brown sugar',
      notes: 'Use the rind and core — not the flesh. Ferment in a jar covered with cloth. Skim any white foam daily.',
    },
    fermentReason: 'Wild yeasts naturally present on pineapple skin kick off fermentation when combined with sugar and water, producing a lightly alcoholic and probiotic-rich tropical drink.',
    suggestedFlavoring: ['cinnamon stick', 'cloves', 'tamarind', 'dried chili', 'lime', 'fresh ginger'],
    timeline: 'Ready in 2–3 days at room temperature. Strain, bottle, and refrigerate to stop fermentation.',
    days: { min: 2, max: 3 },
    proTip: "Don't throw away your pineapple core — that's where the most wild yeast lives. The riper the pineapple, the faster and more complex the fermentation.",
    healthBenefits: [
      'Rich in bromelain from pineapple, which aids protein digestion',
      'Contains beneficial wild bacteria and yeasts',
      'High in vitamin C from pineapple',
      'Low-alcohol and naturally probiotic',
      'Anti-inflammatory properties from bromelain',
    ],
  },
  {
    id: 'kvass',
    name: 'Bread Kvass',
    origin: 'Russia / Eastern Europe',
    emoji: '🍞',
    desc: 'A centuries-old Russian fermented drink made from dark rye bread. Earthy, malty, slightly sour — like a non-alcoholic beer with real depth.',
    tag: 'wild ferment',
    cardType: 'drink',
    fermentationMethod: {
      name: 'Bread Fermentation',
      starterCulture: 'Wild yeast from toasted rye bread',
      base: '2L water per 300g dark rye bread',
      sugarAmount: '80–100g sugar or honey',
      notes: 'Toast the rye bread until deeply golden for color and flavor. Strain through cheesecloth. A small piece of sourdough starter accelerates fermentation.',
    },
    fermentReason: 'Toasted rye bread contains wild yeasts and starches that, combined with warm water and sugar, ferment rapidly into a malt-flavored, lightly carbonated drink with under 1% alcohol.',
    suggestedFlavoring: ['fresh mint', 'lemon', 'raisins', 'blackcurrant', 'caraway', 'horseradish'],
    timeline: 'Ready in 1–3 days. Strain, bottle, and refrigerate — it develops more fizz as it chills.',
    days: { min: 1, max: 3 },
    proTip: "The deeper you toast the bread, the darker and more complex your kvass. Don't be afraid of nearly-burned edges — they add color and depth without bitterness.",
    healthBenefits: [
      'Good source of B vitamins from rye bread',
      'Contains beneficial lactic acid bacteria',
      'Naturally low in alcohol (under 1%)',
      'May aid digestion and support gut health',
      'Rich in electrolytes and trace minerals',
    ],
  },
  {
    id: 'jun-tea',
    name: 'Jun Tea',
    origin: 'Tibet / Himalayas',
    emoji: '🍯',
    desc: 'Often called the "champagne of kombucha." Jun is brewed with green tea and raw honey — lighter, more delicate, and subtly floral than its black-tea cousin.',
    tag: 'jun SCOBY',
    cardType: 'drink',
    fermentationMethod: {
      name: 'Jun SCOBY Fermentation',
      starterCulture: 'Jun SCOBY (honey-adapted)',
      base: '1L brewed green tea, cooled below 40°C',
      sugarAmount: '60–80ml raw honey per liter',
      notes: 'Use only green tea and raw honey. Never add honey to hot liquid — heat destroys its beneficial enzymes. A regular kombucha SCOBY can adapt but a dedicated Jun SCOBY gives best results.',
    },
    fermentReason: 'The Jun SCOBY is specifically adapted to ferment honey rather than cane sugar, producing a more complex organic acid profile with subtle floral notes from both green tea and raw honey.',
    suggestedFlavoring: ['lavender', 'rose petals', 'elderflower', 'lemon verbena', 'jasmine', 'peach'],
    timeline: 'Ready in 7–10 days. Lighter-tasting than kombucha — taste from day 5. Second ferment optional for more fizz.',
    days: { min: 7, max: 10 },
    proTip: 'Never heat your honey — not even to dissolve it. The beneficial enzymes and antimicrobial compounds that make Jun special are destroyed above 40°C.',
    healthBenefits: [
      'Contains enzymes and antioxidants from raw honey',
      'EGCG catechins from green tea support immune health',
      'Probiotic-rich with a diverse bacteria profile',
      'May have anti-inflammatory properties',
      'Lighter on the digestive system than regular kombucha',
    ],
  },
  {
    id: 'ginger-beer',
    name: 'Ginger Beer',
    origin: 'England',
    emoji: '🔥',
    desc: 'Fiery, spicy, and intensely refreshing. Brewed with a live ginger bug, the result is a naturally carbonated drink with real heat and serious depth.',
    tag: 'ginger bug',
    cardType: 'drink',
    fermentationMethod: {
      name: 'Ginger Bug Fermentation',
      starterCulture: 'Ginger bug (wild yeast from fresh ginger)',
      base: '1L water + ginger syrup',
      sugarAmount: '150g sugar per liter',
      notes: 'Build a ginger bug first over 3–5 days by feeding fresh ginger and sugar daily. Add bug to ginger syrup, bottle immediately, and burp daily to prevent over-pressurization.',
    },
    fermentReason: "Fresh ginger hosts wild yeasts and beneficial bacteria on its skin. Fed with sugar and water daily, these cultures create a powerful ginger bug starter that naturally carbonates any sweetened liquid.",
    suggestedFlavoring: ['lemon', 'lime', 'turmeric', 'chili flakes', 'fresh mint', 'black pepper'],
    timeline: 'Ginger bug: 3–5 days to establish. Full ginger beer: 4–7 days total from start to finish.',
    days: { min: 4, max: 7 },
    proTip: 'Burp your bottles every day after sealing — ginger bug creates serious pressure fast. Use plastic bottles at first so you can squeeze them to gauge carbonation level.',
    healthBenefits: [
      'Gingerol and shogaol from ginger reduce inflammation',
      'Proven to aid nausea, motion sickness, and morning sickness',
      'Natural probiotics from live fermentation',
      'Supports healthy digestion and gut motility',
      'Warming, circulatory, and immune-boosting properties',
    ],
  },
  {
    id: 'beet-kvass',
    name: 'Beet Kvass',
    origin: 'Ukraine / Russia',
    emoji: '❤️',
    desc: 'Deep crimson, earthy, and tangy. Just beets, salt, and water — fermented into a mineral-rich tonic that looks as dramatic as it tastes.',
    tag: 'lacto-ferment',
    cardType: 'drink',
    fermentationMethod: {
      name: 'Lacto-Fermentation',
      starterCulture: 'Wild lacto bacteria (salt-activated)',
      base: '1L non-chlorinated water per 500g beets',
      sugarAmount: '1 tbsp non-iodized salt — no sugar needed',
      notes: 'Chop beets into chunks, do not grate — excess surface area invites spoilage. Keep fully submerged under brine. A splash of sauerkraut liquid speeds things up.',
    },
    fermentReason: 'Salt draws moisture from beets and inhibits harmful bacteria, while wild lactobacillus cultures thrive and produce lactic acid, transforming the liquid into a deeply mineralizing, probiotic-rich tonic.',
    suggestedFlavoring: ['orange peel', 'caraway seeds', 'cloves', 'horseradish', 'ginger', 'bay leaf'],
    timeline: 'Ready in 3–5 days at room temperature. Strain and refrigerate. The beets can yield a second, lighter batch.',
    days: { min: 3, max: 5 },
    proTip: 'Drink just 30–60ml (a small shot) per day — beet kvass is potent. Too much too fast can cause a detox reaction. Build up gradually over a week.',
    healthBenefits: [
      'Exceptionally high in nitrates that support cardiovascular health',
      'Betalains provide powerful anti-inflammatory and antioxidant effects',
      'Supports liver detoxification pathways',
      'Rich in folate, potassium, and manganese',
      'Lacto-fermentation increases the bioavailability of all nutrients',
    ],
  },
  {
    id: 'milk-kefir',
    name: 'Milk Kefir',
    origin: 'Caucasus Mountains',
    emoji: '🥛',
    desc: 'Tangy, creamy, pourable — but alive with up to 61 strains of bacteria and yeast. The most probiotic-dense fermented drink you can make at home.',
    tag: 'kefir grains',
    cardType: 'drink',
    fermentationMethod: {
      name: 'Grain Fermentation',
      starterCulture: 'Milk kefir grains',
      base: 'Whole cow or goat milk',
      sugarAmount: 'No added sugar — grains feed on lactose',
      notes: 'Add grains to milk (ratio ~1:10 by weight), cover with cloth, ferment at room temperature. Strain grains out and reuse immediately.',
    },
    fermentReason: 'Milk kefir grains are a complex polysaccharide matrix hosting dozens of bacterial and yeast species that digest lactose, casein, and whey proteins, transforming milk into a highly digestible probiotic drink.',
    suggestedFlavoring: ['vanilla', 'honey', 'strawberry', 'mango', 'cinnamon', 'cardamom'],
    timeline: 'Ready in 18–24 hours at room temperature. Second ferment for more tang and thickness: up to 48 hours.',
    days: { min: hours(18), max: 1 },
    proTip: "Over-fermented kefir separates into curds and whey — don't throw it out. Shake to recombine, or strain for kefir cheese. The drained whey is liquid gold for your next batch.",
    healthBenefits: [
      'Contains up to 61 strains of bacteria and yeasts — highest of any fermented drink',
      'Often tolerated by lactose-intolerant people due to near-complete lactose digestion',
      'Rich in calcium, complete protein, and phosphorus',
      'May reduce allergy and asthma symptoms',
      'Strongest evidence base of any probiotic food for long-term gut health',
    ],
  },
];

export const DRINKS: Drink[] = RAW_DRINKS.map(({ tag, ...d }) => ({
  ...d,
  tags: [tag, formatFermentDays(d.days)],
}))

export const drinksBySlug = Object.fromEntries(DRINKS.map(d => [d.id, d]));
