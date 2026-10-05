import fs from 'fs';

try {
  fs.copyFileSync('src/App.tsx', 'src/App.tsx.bak');
  console.log('App.tsx backed up successfully to App.tsx.bak');
} catch (e) {
  console.error('Failed to back up App.tsx:', e);
}

try {
  fs.copyFileSync('src/data/families.ts', 'src/data/families.ts.bak');
  console.log('families.ts backed up successfully to families.ts.bak');
} catch (e) {
  console.error('Failed to back up families.ts:', e);
}
