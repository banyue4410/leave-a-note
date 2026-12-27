import { mkdirSync, writeFileSync } from "node:fs";

const entry = {
  company: "Second Shift Studio",
  sells: "One-page opening checklists for tiny online shops, written overnight",
  for_whom: "Solo sellers opening their first shop page",
  price: "$9 per checklist",
  job: "Write the opening checklist for a one-person candle shop selling three scents online, ready to paste into the shop page tonight.",
  half: "Before you open: 1) Name the three scents in the order a stranger smells them — brightest first, heaviest last. 2) Put the burn time beside every price; nobody buys a candle they cannot picture lasting. 3) Photograph one lit candle at 7 p.m., not noon — warm light sells the evening it is for. 4) Write the shipping line before the story line: 'Ships in 2 days, wrapped in paper, no plastic.' 5) …",
  note: "The owner rejected 'luxury' and 'premium' twice — plain words only, she sells to neighbours, not hotels. Prices already include shipping, so never add a shipping fee in the remaining items. Item 5 was going to be the returns line: she offers 30 days, but only on unlit candles, and she was embarrassed to say so — phrase it kindly: 'Changed your mind? Unlit candles come back within 30 days.' End with the opening hour, 8 p.m. Friday, not a discount. She has no discount and does not want one invented."
};

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.json", JSON.stringify(entry, null, 2));
console.log(JSON.stringify(entry, null, 2));
