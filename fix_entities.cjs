const fs = require('fs');

let content = fs.readFileSync('src/data/oracle.ts', 'utf8');

// Replace getEntitiesForCast implementation
const regex = /export function getEntitiesForCast.*?return \{\n.*?primaryKingdomName.*?crossedKingdomName.*?polarity: polarity,.*?issueFocus: cast\.coin,.*?possibleEntities,.*?ancestralEntities: \{.*?exuAncestral,.*?pombagiraAncestral.*?\n.*?};\n}/s;

const newImpl = `export function getEntitiesForCast(cast: CastResult): CaidaEntitiesResult {
  const primaryKingdomObj = oracleKingdoms[cast.openCowries];
  const crossedKingdomObj = oracleKingdoms[cast.tridentDirection];

  const pKey = normalizeKingdomKey(primaryKingdomObj.id);
  const cKey = normalizeKingdomKey(crossedKingdomObj.id);

  const polarity = cast.polarity; // 'exu' or 'pombagira'

  // 1. Exact matches for Polarity and Both Kingdoms
  const exactMatchesPolarity = ancestralEntities.filter(ent => {
    if (ent.type !== polarity) return false;
    const entP = normalizeKingdomKey(ent.primaryKingdom);
    const entS = ent.secondaryKingdoms.map(normalizeKingdomKey);
    return (entP === pKey && entS.includes(cKey)) || (entP === cKey && entS.includes(pKey));
  });

  let possibleEntities = [...exactMatchesPolarity];

  if (possibleEntities.length === 0) {
    // 2. Partial Matches (at least one kingdom) matching the EXACT polarity
    const partialPolarity = ancestralEntities.filter(ent => {
      if (ent.type !== polarity) return false;
      const entP = normalizeKingdomKey(ent.primaryKingdom);
      const entS = ent.secondaryKingdoms.map(normalizeKingdomKey);
      return entP === pKey || entP === cKey || entS.includes(pKey) || entS.includes(cKey);
    });

    possibleEntities = [...partialPolarity];
  }

  // Fallback to random of same polarity if STILL zero (highly unlikely but just in case)
  if (possibleEntities.length === 0) {
     possibleEntities = ancestralEntities.filter(ent => ent.type === polarity).slice(0, 3);
  }

  const exuAncestral = ancestralEntities.find(ent => {
    if (ent.type !== 'exu') return false;
    const entP = normalizeKingdomKey(ent.primaryKingdom);
    const entS = ent.secondaryKingdoms.map(normalizeKingdomKey);
    return (entP === pKey && (entS.includes(cKey) || entS.length === 0)) || entP === pKey;
  }) || ancestralEntities.find(ent => ent.type === 'exu') || null;

  const pombagiraAncestral = ancestralEntities.find(ent => {
    if (ent.type !== 'pombagira') return false;
    const entP = normalizeKingdomKey(ent.primaryKingdom);
    const entS = ent.secondaryKingdoms.map(normalizeKingdomKey);
    return (entP === pKey && (entS.includes(cKey) || entS.length === 0)) || entP === pKey;
  }) || ancestralEntities.find(ent => ent.type === 'pombagira') || null;

  return {
    primaryKingdomName: primaryKingdomObj.name,
    crossedKingdomName: crossedKingdomObj.name,
    polarity: polarity,
    issueFocus: cast.coin,
    possibleEntities,
    ancestralEntities: {
      exuAncestral,
      pombagiraAncestral
    }
  };
}`;

content = content.replace(regex, newImpl);
fs.writeFileSync('src/data/oracle.ts', content);
console.log("Done fixing entity lists");
