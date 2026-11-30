export const COMPATIBILITY: Record<string, {
  salt: string[]
  vinegar: string[]
  note: string
}> = {
  cucumber: {
    salt: ['garlic', 'green-bean', 'cabbage', 'radish'],
    vinegar: ['red-onion', 'carrot', 'bell-pepper', 'jalapeno'],
    note: 'Classic dill pickle companions',
  },
  carrot: {
    salt: ['green-bean', 'cauliflower', 'radish', 'beet'],
    vinegar: ['jalapeno', 'red-onion', 'cauliflower', 'bell-pepper'],
    note: 'Mixed veg pickles — hold their crunch together',
  },
  jalapeno: {
    salt: ['garlic', 'carrot', 'radish'],
    vinegar: ['carrot', 'red-onion', 'cauliflower', 'bell-pepper'],
    note: 'Escabeche-style — classic Mexican mixed pickle',
  },
  'red-onion': {
    salt: ['beet', 'cabbage', 'radish'],
    vinegar: ['carrot', 'bell-pepper', 'cucumber', 'jalapeno'],
    note: 'Adds sweetness and colour to any mixed jar',
  },
  beet: {
    salt: ['cabbage', 'carrot', 'red-onion', 'radish'],
    vinegar: ['carrot', 'red-onion'],
    note: 'Turns everything in the jar a beautiful magenta',
  },
  'green-bean': {
    salt: ['cucumber', 'carrot', 'cauliflower', 'garlic'],
    vinegar: ['carrot', 'cauliflower', 'bell-pepper'],
    note: 'Classic mixed veg — holds its snap alongside other firm veg',
  },
  cauliflower: {
    salt: ['carrot', 'green-bean', 'beet', 'radish'],
    vinegar: ['carrot', 'jalapeno', 'bell-pepper', 'red-onion'],
    note: 'Romanian murături-style — great in mixed winter jars',
  },
  radish: {
    salt: ['carrot', 'cucumber', 'beet', 'green-bean'],
    vinegar: ['carrot', 'red-onion', 'jalapeno'],
    note: 'Adds peppery depth and visual contrast',
  },
  cabbage: {
    salt: ['carrot', 'beet', 'radish', 'red-onion'],
    vinegar: ['carrot', 'red-onion'],
    note: 'Curtido and kimchi-style — ferments well with root veg',
  },
  garlic: {
    salt: ['cucumber', 'green-bean', 'carrot', 'cauliflower'],
    vinegar: ['jalapeno', 'carrot', 'asparagus'],
    note: 'Flavour enhancer — works with almost everything',
  },
  asparagus: {
    salt: ['garlic', 'green-bean', 'carrot'],
    vinegar: ['garlic', 'carrot', 'bell-pepper'],
    note: 'Best in elegant mixed jars — pairs with firm veg',
  },
  'bell-pepper': {
    salt: ['carrot', 'cauliflower', 'green-bean'],
    vinegar: ['jalapeno', 'red-onion', 'carrot', 'cauliflower'],
    note: 'Adds sweetness and colour — great in antipasto-style jars',
  },
}
