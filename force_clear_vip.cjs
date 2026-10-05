const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Inside useState(() => {
const oldTry = /try \{\n\s*const saved = localStorage\.getItem\("quimbanda_subscription"\);\n\s*if \(saved\) return JSON\.parse\(saved\);\n\s*\} catch \(e\) \{\}/;

const newTry = `try {
      const saved = localStorage.getItem("quimbanda_subscription");
      if (saved) {
         const parsed = JSON.parse(saved);
         if (parsed.subscriberId === "QMB-777-VIP") {
             // Overwrite old default VIP with free
             localStorage.removeItem("quimbanda_subscription");
         } else {
             return parsed;
         }
      }
    } catch (e) {}`;

content = content.replace(oldTry, newTry);
fs.writeFileSync('src/App.tsx', content);
console.log("VIP default bypass added.");
