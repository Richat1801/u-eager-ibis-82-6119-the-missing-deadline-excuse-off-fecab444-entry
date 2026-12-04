import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MAX_WORDS = 30;
const MAX_CHARS = 200;

function countWords(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

function validateSentence(sentence: string): void {
  if (sentence.length === 0) {
    throw new Error("sentence.txt is empty");
  }
  if (sentence.length > MAX_CHARS) {
    throw new Error(`sentence is ${sentence.length} chars, over the ${MAX_CHARS} limit`);
  }
  const words = countWords(sentence);
  if (words > MAX_WORDS) {
    throw new Error(`sentence is ${words} words, over the ${MAX_WORDS} limit`);
  }
  if (!sentence.endsWith(".")) {
    throw new Error("sentence must end with a full stop (one sentence)");
  }
}

const sentence = readFileSync(new URL("./sentence.txt", import.meta.url), "utf8").trim();
validateSentence(sentence);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence + "\n");
