const fs = require('fs');

let content = fs.readFileSync('src/components/OracleReading.tsx', 'utf8');

const interfaceRegex = /export function OracleReading\(\) \{/;
const newInterface = `export interface OracleReadingProps {
  hasSubscription?: boolean;
}

export function OracleReading({ hasSubscription: globalSubscription = false }: OracleReadingProps = {}) {`;
content = content.replace(interfaceRegex, newInterface);

const stateRegex = /const \[hasSubscription, setHasSubscription\] = useState<boolean>\(false\);/;
const newState = `const [localSubscription, setLocalSubscription] = useState<boolean>(false);
  const hasSubscription = globalSubscription || localSubscription;`;
content = content.replace(stateRegex, newState);

const payRegex = /setHasSubscription\(true\);/g;
const newPay = `setLocalSubscription(true);`;
content = content.replace(payRegex, newPay);

fs.writeFileSync('src/components/OracleReading.tsx', content);

let appContent = fs.readFileSync('src/App.tsx', 'utf8');
const renderRegex = /<OracleReading \/>/;
const newRender = `<OracleReading hasSubscription={subscription.status === "active"} />`;
appContent = appContent.replace(renderRegex, newRender);

fs.writeFileSync('src/App.tsx', appContent);
console.log("Oracle props fixed.");
