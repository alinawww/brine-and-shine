// src/data/readyMadeRecipes.ts
// Quantities and method for all 10 ready-made classic recipes, authored
// "per 1kg" of the primary vegetable so they scale the same way custom
// ingredient recipes do (see scaleRecipe.ts / brineVariants.ts).

export const READY_MADE_RECIPES: Record<string, {
  ingredients: string
  spices: string
  method: string
}> = {

  sauerkraut: {
    ingredients: `**For 1kg green cabbage:**
• 20g non-iodized salt (about 1 tbsp + 1 tsp)
No water needed — massaging releases the cabbage's own brine.`,
    spices: `Per 1kg cabbage:
• Optional: 1 tsp caraway seeds
• Optional: 1 tsp juniper berries, lightly crushed`,
    method: `1. Remove outer leaves. Quarter the cabbage and finely shred (2–3mm strips).
2. Weigh the shredded cabbage. Add 20g salt per 1kg.
3. Massage vigorously for 8–10 minutes until the cabbage releases enough liquid to fully submerge itself.
4. Mix in caraway or juniper if using.
5. Pack tightly into jars, pressing down firmly after each handful — the brine should rise above the cabbage.
6. Weigh down to keep everything submerged. Cover loosely.
7. Ferment at room temperature, pressing down daily for the first week.`,
  },

  kimchi: {
    ingredients: `**For 1kg napa cabbage:**
• 40g non-iodized salt, for the initial brine soak (about 3 tbsp)
• 2L water, for soaking
• 300g Korean radish, cut into matchsticks
• 100g green onions, cut into 4cm pieces
• 30ml fish sauce (or soy sauce for a vegan version)`,
    spices: `Per 1kg napa cabbage:
• 60g gochugaru (Korean chili flakes)
• 6 garlic cloves, minced
• 1 tbsp fresh ginger, grated
• 1 tbsp sugar
• 1 tbsp toasted sesame seeds, to finish`,
    method: `1. Quarter the napa cabbage lengthwise and cut into 4cm pieces.
2. Dissolve the salt in the water. Soak the cabbage for 1–2 hours, tossing occasionally, until the stems bend without snapping.
3. Rinse the cabbage 2–3 times and drain thoroughly.
4. Whisk gochugaru, garlic, ginger, sugar, and fish sauce into a thick paste.
5. Toss the drained cabbage with the paste, radish, and green onions — wear gloves, gochugaru stains.
6. Pack tightly into jars, pressing down so the paste covers everything.
7. Leave at room temperature for 1–2 days, then move to the fridge to slow fermentation.
8. Sprinkle with sesame seeds before serving.`,
  },

  'romanian-pink-cauliflower': {
    ingredients: `**For 1kg cauliflower:**
• 1L cold water
• 20g non-iodized salt (1 tbsp + 1 tsp)
• 1 small beetroot (about 80g), peeled and sliced — for color
• 2 celery stalks, cut into batons
• 4 garlic cloves, peeled`,
    spices: `Per 1kg cauliflower:
• 1 bunch fresh dill
• 1 tbsp black peppercorns
• 2–3 bay leaves
• Optional: 1 small piece horseradish root`,
    method: `1. Break cauliflower into medium florets (3–4cm).
2. Dissolve the salt in cold water to make the brine.
3. Layer cauliflower, beetroot slices, celery, and garlic in a jar.
4. Pour cold brine over until fully submerged.
5. Weigh down and cover loosely.
6. Ferment at room temperature — the pink deepens day by day.
7. Move to the fridge once the color and sourness suit your taste.`,
  },

  'ogorki-kiszone': {
    ingredients: `**For 1kg pickling cucumbers:**
• 1L cold water
• 30g non-iodized salt (2 tbsp) — a stronger brine than sweet pickles
• 5–6 garlic cloves, peeled and halved
• 1 small piece horseradish root (5cm), sliced`,
    spices: `Per 1kg cucumbers:
• 1 large bunch fresh dill (flowering heads if possible)
• 1 tbsp black peppercorns
• 1 tsp allspice berries
• 2–3 bay leaves
• 1 tsp mustard seeds`,
    method: `1. Use cucumbers picked the same day if possible — older ones go soft.
2. Wash and pack tightly into a jar, tucking garlic, dill, and horseradish between them.
3. Dissolve the salt in cold water and pour over until fully submerged.
4. Weigh down with a small plate or a brine-filled bag.
5. Cover loosely with a cloth and ferment at room temperature.
6. Taste from day 3 — move to the fridge once sour enough to slow things down.`,
  },

  takuan: {
    ingredients: `**For 1kg daikon radish:**
• 1kg daikon, whole or halved lengthwise, sun-dried 1–2 days until bendable
• 60g non-iodized salt (about 4 tbsp)
• 100g rice bran (nuka) — or substitute extra salt if unavailable`,
    spices: `Per 1kg daikon:
• 1 tsp turmeric powder, for the golden color
• 1–2 dried chilies
• 1 small piece kombu kelp (5cm)`,
    method: `1. Sun-dry the daikon for 1–2 days, turning occasionally, until it bends without snapping.
2. Mix the rice bran, salt, turmeric, chili, and kombu together.
3. Layer bran mixture and daikon alternately in a crock or jar, ending with a thick layer of bran on top.
4. Weigh down heavily with a clean stone or weighted bag — daikon needs real pressure to release liquid.
5. Ferment in a cool spot, checking weekly that liquid stays above the daikon.
6. Ready to taste from 1–2 weeks; traditional batches age for months.`,
  },

  curtido: {
    ingredients: `**For 1kg green cabbage:**
• 200g carrots, grated
• 100g white onion, thinly sliced
• 1–2 jalapeños, thinly sliced
• 15g non-iodized salt (1 tbsp)`,
    spices: `Per 1kg cabbage:
• 1 tsp dried oregano
• ½–1 tsp red chili flakes
• 60ml apple cider vinegar, added just before packing`,
    method: `1. Finely shred the cabbage and place in a large bowl with the carrots, onion, and jalapeño.
2. Sprinkle with salt and massage for 3–4 minutes until it starts to release liquid.
3. Mix in the oregano and chili flakes.
4. Pack tightly into jars — the vegetables should sit just below their own liquid.
5. Splash the vinegar over the top and press down once more.
6. Ferment at room temperature — 1 day for a fresh, light crunch, 3 days for a deeper tang.
7. Refrigerate once it reaches the sourness you like.`,
  },

  torshi: {
    ingredients: `**For 1kg mixed vegetables (cauliflower, eggplant, celery, carrots):**
• 750ml white vinegar (5% acidity)
• 250ml water
• 20g salt (1 tbsp + 1 tsp)
• 6 garlic cloves, peeled`,
    spices: `Per 1kg vegetables:
• 1 tbsp dried fenugreek leaves
• 1 tbsp dried mint
• 1 tbsp coriander seeds
• 1 tsp turmeric
• 1 tsp black pepper, cracked`,
    method: `1. Cut all vegetables into bite-sized, similar-sized pieces.
2. Blanch the firmer vegetables (cauliflower, carrots) in salted water for 1 minute, then drain well.
3. Layer the vegetables and garlic into large jars.
4. Heat vinegar, water, salt, and spices together until just dissolved — do not boil.
5. Pour the hot brine over the vegetables until fully submerged.
6. Seal and store in a cool, dark place.
7. Age for at least 4 weeks, tasting occasionally — flavor keeps developing for months.`,
  },

  'pao-cai': {
    ingredients: `**For 1L living pao cai brine (enough for about 1kg vegetables per batch):**
• 1L water
• 35g non-iodized salt (about 2½ tbsp)
• 1kg mixed vegetables (napa cabbage, radish, carrots, green beans), cut into large pieces
• 3cm fresh ginger, sliced`,
    spices: `Per 1L brine:
• 1 tbsp Sichuan peppercorns
• 3–4 dried chilies
• 1 star anise
• 4 garlic cloves, smashed
• 30ml rice wine (Shaoxing or similar)`,
    method: `1. Boil the water with salt, then cool completely to room temperature — hot brine kills the wild cultures you need.
2. Add ginger, Sichuan peppercorns, chilies, star anise, garlic, and rice wine to a fermentation crock or jar.
3. Add the cooled brine and stir.
4. Submerge the vegetables fully, weighing down if needed.
5. Seal (a water-sealed crock lid is traditional) and leave at room temperature.
6. First batch takes 3–5 days; once established, top up with fresh vegetables as you remove old ones — the brine keeps going indefinitely.`,
  },

  shibazuke: {
    ingredients: `**For 1kg Japanese eggplant and cucumber (combined):**
• 30g non-iodized salt (2 tbsp)
• 50g myoga ginger, thinly sliced
• 30g red shiso leaves, roughly torn`,
    spices: `Per 1kg vegetables:
• 20ml rice vinegar (small amount, added toward the end)`,
    method: `1. Cut the eggplant and cucumber into bite-sized pieces.
2. Toss with salt and let sit for 30 minutes, then squeeze out the excess liquid.
3. Layer with myoga ginger and red shiso leaves — the shiso is what turns everything purple.
4. Weigh down firmly and ferment at room temperature.
5. After 3–4 days, add the rice vinegar and mix through.
6. Continue fermenting until the color deepens to a rich purple, then refrigerate.`,
  },

  'gajar-gobhi-shalgam': {
    ingredients: `**For 1kg mixed vegetables (carrots, cauliflower, turnips):**
• 150ml mustard oil, heated until smoking then cooled
• 25g non-iodized salt (about 2 tbsp)`,
    spices: `Per 1kg vegetables:
• 2 tbsp yellow mustard seeds, coarsely ground
• 1 tbsp turmeric
• 1–2 tbsp red chili powder, to taste
• 1 tbsp fenugreek seeds, lightly crushed`,
    method: `1. Cut vegetables into similar-sized batons or florets. Sun-dry for a few hours to remove surface moisture, if possible.
2. Heat the mustard oil until it just starts to smoke, then let it cool completely — this mellows its sharpness.
3. Mix the cooled oil with salt, mustard seeds, turmeric, chili powder, and fenugreek into a thick paste.
4. Toss the vegetables thoroughly in the spiced oil until evenly coated.
5. Pack into a clean, dry jar.
6. Place in direct sunlight during the day for 3–5 days, bringing it inside at night — the warmth drives fermentation.
7. Shake or stir daily so everything ferments evenly.`,
  },

}
