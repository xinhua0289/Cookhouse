export const camps = [
  { id: 'ridgeview', name: 'Ridgeview Camp' },
  { id: 'pinegrove', name: 'Pinegrove Camp' },
  { id: 'tamarind', name: 'Tamarind Camp' },
]

const dish = (id, name, description, calories, protein, carbs, fat, votes, image) => ({
  id, name, description, calories, protein, carbs, fat, votes, image,
})

const chicken = dish('chicken', 'Hainanese Chicken Rice', 'Poached chicken, fragrant rice, cucumber and ginger chilli sauce.', 590, 32, 67, 22, 48, 'chicken')
const laksa = dish('laksa', 'Singapore Laksa', 'Rice noodles in a coconut broth with prawns, bean sprouts and herbs.', 540, 22, 59, 24, 36, 'laksa')
const nasi = dish('nasi', 'Nasi Lemak', 'Coconut rice, crispy chicken, sambal, egg and crunchy ikan bilis.', 680, 31, 72, 29, 42, 'nasi')
const kaya = dish('kaya', 'Kaya Toast Set', 'Toasted bread with kaya and butter, served with soft-boiled eggs.', 380, 15, 43, 16, 27)
const beehoon = dish('beehoon', 'Fried Bee Hoon', 'Stir-fried rice vermicelli with vegetables, egg and fried shallots.', 435, 16, 61, 14, 19)
const prata = dish('prata', 'Roti Prata with Dhal', 'Flaky pan-fried flatbread with a side of warm lentil curry.', 465, 13, 62, 18, 24)
const rendang = dish('rendang', 'Beef Rendang', 'Slow-cooked spiced beef with steamed rice and sautéed greens.', 620, 33, 65, 25, 39)
const fish = dish('fish', 'Sliced Fish Soup', 'Sliced fish, tofu and greens in a light broth, served with rice.', 445, 30, 51, 13, 21)
const mee = dish('mee', 'Mee Goreng', 'Spicy stir-fried noodles with egg, tofu, greens and lime.', 520, 23, 69, 17, 29)

export const meals = [
  { id: 'breakfast', label: 'Breakfast', hours: '06:30–09:00' },
  { id: 'lunch', label: 'Lunch', hours: '11:30–14:00' },
  { id: 'dinner', label: 'Dinner', hours: '17:30–20:00' },
]

export const menus = {
  ridgeview: { breakfast: [kaya, beehoon, prata], lunch: [chicken, laksa, nasi], dinner: [rendang, fish, mee] },
  pinegrove: { breakfast: [nasi, prata, kaya], lunch: [fish, chicken, mee], dinner: [laksa, rendang, beehoon] },
  tamarind: { breakfast: [prata, nasi, beehoon], lunch: [rendang, laksa, fish], dinner: [chicken, mee, nasi] },
}

export const sampleRatings = {
  ridgeview: [1, 2, 5, 12, 24],
  pinegrove: [0, 2, 4, 17, 19],
  tamarind: [1, 1, 3, 13, 22],
}

export const sampleFeedback = {
  ridgeview: [{ rating: 5, meal: 'lunch', comment: 'The chicken rice was excellent. Loved the ginger chilli sauce.' }, { rating: 4, meal: 'dinner', comment: 'Good variety at dinner. More greens would be welcome.' }],
  pinegrove: [{ rating: 4, meal: 'breakfast', comment: 'The prata was crisp and the dhal was nicely spiced.' }],
  tamarind: [{ rating: 5, meal: 'lunch', comment: 'The fish soup was light and comforting.' }],
}
