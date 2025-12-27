
export const WHO_SCHEDULE = [
  { id: 'w1', name: 'BCG', weeks: 0 },
  { id: 'w2', name: 'Hepatitis B (Birth)', weeks: 0 },
  { id: 'w3', name: 'OPV 0', weeks: 0 },
  { id: 'w4', name: 'DTP-HepB-Hib 1', weeks: 6 },
  { id: 'w5', name: 'Rotavirus 1', weeks: 6 },
  { id: 'w6', name: 'OPV 1', weeks: 6 },
  { id: 'w7', name: 'DTP-HepB-Hib 2', weeks: 10 },
  { id: 'w8', name: 'Rotavirus 2', weeks: 10 },
  { id: 'w9', name: 'OPV 2', weeks: 10 },
  { id: 'w10', name: 'DTP-HepB-Hib 3', weeks: 14 },
  { id: 'w11', name: 'OPV 3', weeks: 14 },
  { id: 'w12', name: 'IPV', weeks: 14 },
  { id: 'w13', name: 'Vitamin A (1)', weeks: 26 },
  { id: 'w14', name: 'Measles 1', weeks: 39 },
];

export const CDC_SCHEDULE = [
  { id: 'c1', name: 'Hep B (Dose 1)', weeks: 0 },
  { id: 'c2', name: 'Hep B (Dose 2)', weeks: 4 },
  { id: 'c3', name: 'RV (Dose 1)', weeks: 8 },
  { id: 'c4', name: 'DTaP (Dose 1)', weeks: 8 },
  { id: 'c5', name: 'Hib (Dose 1)', weeks: 8 },
  { id: 'c6', name: 'PCV13 (Dose 1)', weeks: 8 },
  { id: 'c7', name: 'IPV (Dose 1)', weeks: 8 },
  { id: 'c8', name: 'RV (Dose 2)', weeks: 16 },
  { id: 'c9', name: 'DTaP (Dose 2)', weeks: 16 },
  { id: 'c10', name: 'Hib (Dose 2)', weeks: 16 },
  { id: 'c11', name: 'PCV13 (Dose 2)', weeks: 16 },
  { id: 'c12', name: 'IPV (Dose 2)', weeks: 16 },
];

export const VACCINE_SCHEDULE = WHO_SCHEDULE; // Default

export const MILESTONES_DATA = [
  { id: 'm1', ageMonth: 2, category: 'social', description: 'Begins to smile at people' },
  { id: 'm2', ageMonth: 2, category: 'physical', description: 'Can hold head up and begins to push up when lying on tummy' },
  { id: 'm3', ageMonth: 4, category: 'social', description: 'Spontaneously smiles, especially at people' },
  { id: 'm4', ageMonth: 4, category: 'language', description: 'Begins to babble' },
  { id: 'm5', ageMonth: 6, category: 'physical', description: 'Rolls over in both directions' },
  { id: 'm6', ageMonth: 6, category: 'cognitive', description: 'Shows curiosity about things and tries to get things that are out of reach' },
  { id: 'm7', ageMonth: 9, category: 'physical', description: 'Sits without support' },
  { id: 'm8', ageMonth: 9, category: 'cognitive', description: 'Plays peek-a-boo' },
  { id: 'm9', ageMonth: 12, category: 'physical', description: 'Pulls up to stand, walks holding on to furniture' },
  { id: 'm10', ageMonth: 12, category: 'language', description: 'Says "mama" and "dada" and exclamations like "uh-oh!"' },
  { id: 'm11', ageMonth: 18, category: 'physical', description: 'Walks alone' },
  { id: 'm12', ageMonth: 24, category: 'language', description: 'Says sentences with 2 to 4 words' },
];
