/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DictionaryEntry } from "../types";
import { tupiWords } from "./languages_tupi";
import { tupiExtraWords } from "./languages_tupi_extra";
import { tupiAntigoVol2Words } from "./languages_tupi_antigo_vol2";
import { tupiAntigoVol3Words } from "./languages_tupi_antigo_vol3";
import { tupiGuaraniVol2Words } from "./languages_tupi_guarani_vol2";
import { bantuWords } from "./languages_bantu";
import { bantuExtraWords } from "./languages_bantu_extra";
import { kikongoVol2Words } from "./languages_bantu_kikongo_vol2";
import { kimbunduVol2Words } from "./languages_bantu_kimbundu_vol2";
import { umbunduVol2Words } from "./languages_bantu_umbundu_vol2";
import { yorubaWords } from "./languages_yoruba";
import { yorubaVol2Words } from "./languages_yoruba_vol2";
import { mandinkaWords } from "./languages_mandinka";
import { mandinkaVol2Words } from "./languages_mandinka_vol2";
import { brazilianWords } from "./languages_brazil";

// Concatenate all dictionary modules
const unsortedData: DictionaryEntry[] = [
  ...tupiWords,
  ...tupiExtraWords,
  ...tupiAntigoVol2Words,
  ...tupiAntigoVol3Words,
  ...tupiGuaraniVol2Words,
  ...bantuWords,
  ...bantuExtraWords,
  ...kikongoVol2Words,
  ...kimbunduVol2Words,
  ...umbunduVol2Words,
  ...yorubaWords,
  ...yorubaVol2Words,
  ...mandinkaWords,
  ...mandinkaVol2Words,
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
