import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
// Kampung crackle: bilis oil first, belacan sambal second, crust shards third.
const lines = [
  "KAMPUNG CRACKLE FRIED RICE (2): 400g cold cooked jasmine rice, loosened; 60g ikan bilis (dried anchovies), rinsed+dried; 2 eggs beaten+salt pinch; 120g kangkung (water spinach), 4cm lengths; pounded: 4 shallots, 3 garlic, 5 bird's chillies. Sauce: 8g toasted belacan (shrimp paste), 1 tbsp light soy, 1 tsp kecap manis, 1/2 tsp sugar, 1 tbsp lime juice.",
  "1) Wok high, 3 tbsp oil: bilis 2 min crisp+golden, lift out, keep oil.",
  "2) Medium-high: aromatics+belacan 90 sec, brick-red, fragrant.",
  "3) High: rice one layer, press 90 sec untouched for smoky crust shards; toss 2 min.",
  "4) Eggs in cleared gap, scramble 30 sec, fold in. Sauce round hot rim, toss 1 min.",
  "5) Kangkung 30 sec, snapping green. Off heat lime; half bilis in, half crisp on top.",
  "Variations: a) 150g prawns seared 1 min for bilis. b) 50g petai with kangkung.",
  "Tips: 1) Day-old rice tray-spread 10 min: dry fries, wet steams. 2) One uncrowded layer; heaped wok = soggy. 3) Sauce on rim: caramelises for wok hei, never wets grains.",
];
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lines.join("\n"));
chmodSync("/output/entry.txt", 0o644);
