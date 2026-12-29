/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DictionaryEntry } from "../types";
import { tupiWords } from "./languages_tupi";
import { bantuWords } from "./languages_bantu";
import { brazilianWords } from "./languages_brazil";

// Concatenate all dictionary modules
const unsortedData: DictionaryEntry[] = [
  ...tupiWords,
  ...bantuWords,
  ...brazilianWords,
];

// Remove potential duplicate IDs
const seenIds = new Set<string>();
const uniqueData = unsortedData.filter((entry) => {
  if (seenIds.has(entry.id)) {
    return false;
  }
  seenIds.add(entry.id);
  return true;
});

// Sort alphabetically by the 'word' field using Portuguese locale rules (ignoring accents/case for natural sorting)
export const dictionaryData: DictionaryEntry[] = [...uniqueData].sort((a, b) => {
  return a.word.localeCompare(b.word, "pt-BR", { sensitivity: "base" });
});
