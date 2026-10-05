const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const imports = `import React, { useState, useEffect } from "react";
import { OracleReading } from "./components/OracleReading";
import { motion, AnimatePresence } from "motion/react";
import {
  BookOpen, Compass, Sparkles, Moon, Volume2, Award,
  ShieldCheck, Heart, Coins, Trees, Activity, Trophy,
  Calendar, Search, Filter, RotateCw, History, Trash2,
  CalendarDays, ChevronRight, Info, Clock, BookMarked,
  Leaf, Download, Map, Flame, Mountain, Droplets, Wind, Users
} from "lucide-react";
import { historyChapters } from "./data/history";
import { kingdoms as kingdomsData, KingdomData } from "./data/kingdoms";
import { herbsData, Herb } from "./data/herbs";
import { dictionaryData } from "./data/languages";
import { oracleKingdoms, caidasDefinitions, CastResult, generateReading, OracleKingdom } from "./data/oracle";
import { entities as ancestralEntities } from "./data/entities";
import { Chapter, PastReading, DictionaryEntry } from "./types";

`;

// Strip all the broken top stuff up to the first export const kingdomsInCircle
const startIdx = code.indexOf('export const kingdomsInCircle');
if (startIdx !== -1) {
  code = imports + code.substring(startIdx);
  fs.writeFileSync('src/App.tsx', code);
}
