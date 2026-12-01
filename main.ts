import * as fs from "node:fs";

const review =
  "★☆☆☆☆ Gorgeous views, zero upkeep. The landlord never fixes the climate, the Wi-Fi dies in tunnels, and the neighbours have stomped since the Ice Age.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", review, "utf8");
