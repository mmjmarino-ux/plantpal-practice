console.log("PlantPal is growing!");

const plants = ["Monstera", "Snake Plant", "Pothos"];

plants.forEach((plant, index) => {
  console.log(`${index + 1}. ${plant}`);
});

const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
  { name: "Fern", moisture: 45 },
  { name: "Cactus", moisture: 8 },
  { name: "Peace Lily", moisture: 30 },
];

// Fix: the AI used ">" so it picked the plants with WET soil.
// Dry soil means moisture below 30, so I changed it to "<".
// Decision: Peace Lily is exactly 30, so it does NOT need water yet.
// "Below 30" is dry, and 30 is the limit, not below it.
function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));
