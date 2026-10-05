const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(
  `    } catch (e) {
      console.error(e);
    }
  // Mapping of family number`,
  `    } catch (e) {
      console.error(e);
    }
  };
  // Mapping of family number`
);

fs.writeFileSync('src/App.tsx', code);
