// A letter to the first customer of the company I would open.
import { mkdirSync, writeFileSync } from "node:fs";

const entry: string = [
  "Porchlight Review reads a small shop's online reviews overnight and sends the owner the three things customers keep saying, for $19 a week.",
  "",
  "Dear first customer,",
  "",
  "I read your 214 reviews at 2:14 a.m., when nobody was performing. Eleven people love the cardamom bun. Four mention the card machine freezing at 8:40 on rainy mornings, and one woman, in March, wrote 'the queue forgave it because the window steamed up like a greenhouse.' That sentence is worth more than a star rating: it tells you what to protect.",
  "",
  "That is the whole service. Every Monday at 6 a.m. you get one page: what people praise, what quietly costs you customers, and the exact words they use, so your sign can answer in their language. No dashboard, no login, nothing to install. $19 a week, cancel by replying 'enough'.",
  "",
  "Reply 'porchlight' and the first page is free. If it tells you nothing you did not know, keep the page and pay nothing.",
].join("\n");

function assertLetter(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0 || trimmed.length > 1000) {
    throw new Error("letter must be 1 to 1000 characters");
  }
  if (!trimmed.includes("$19")) {
    throw new Error("letter must state the price");
  }
  // Structure: company line, greeting, evidence, offer, one-word reply.
  const paragraphs = trimmed.split("\n\n");
  if (paragraphs.length !== 5) {
    throw new Error(`letter must have 5 paragraphs, has ${paragraphs.length}`);
  }
  for (const beat of ["214 reviews", "2:14 a.m.", "Reply 'porchlight'", "first page is free"]) {
    if (!trimmed.includes(beat)) throw new Error(`letter lost a beat: ${beat}`);
  }
  if (/https?:|@/.test(trimmed)) throw new Error("letter must carry no link or address");
  return trimmed;
}

const text = assertLetter(entry);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(text);
