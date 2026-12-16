import { readFile, access } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const PAGES = {
  "overview": "index.html",
  "planning": "planejamento.html",
  "pantry": "despensa.html",
  "shopping": "compras.html",
  "prices": "precos.html",
  "budget": "orcamento.html",
  "meals": "alimentacao.html",
  "gallery": "galeria.html",
  "reports": "relatorios.html",
  "library": "recursos.html",
  "settings": "configuracoes.html"
};
const REQUIRED = {
  "overview": [
    "overviewMetrics",
    "smartInsights",
    "budgetOverview",
    "replenishmentPreview",
    "expiryPreview"
  ],
  "planning": [
    "planDate",
    "planDays",
    "generateList",
    "consumptionEditor",
    "planningResult",
    "weekPreview"
  ],
  "pantry": [
    "pantrySearch",
    "pantryCategory",
    "pantryLocation",
    "pantrySort",
    "pantrySummary",
    "pantryList",
    "openLotForm",
    "itemDialog",
    "lotForm",
    "lotName",
    "lotQuantity",
    "lotCategory",
    "lotExpiry",
    "lotLocation",
    "lotBrand",
    "lotMinimum",
    "saveLot"
  ],
  "shopping": [
    "shoppingList",
    "shoppingTotal",
    "shoppingForm",
    "shopName",
    "shopCategory",
    "shopQty",
    "shopPrice",
    "shopPriority",
    "addShoppingItem",
    "clearChecked",
    "printList",
    "confirmShopping"
  ],
  "prices": [
    "priceMetrics",
    "priceForm",
    "priceProduct",
    "priceStore",
    "priceAmount",
    "pricePackQty",
    "priceUnit",
    "priceDate",
    "pricePhoto",
    "pricePreview",
    "priceSearch",
    "priceHistory",
    "priceComparison",
    "imageDialog",
    "largeImage",
    "largeImageMeta",
    "closeImage"
  ],
  "budget": [
    "monthlyLimit",
    "budgetThreshold",
    "budgetDetails",
    "budgetForm",
    "monthLabel",
    "expenseForm",
    "expenseList",
    "expenseName",
    "expenseAmount",
    "expenseCategory",
    "expenseDate"
  ],
  "meals": [
    "mealForm",
    "mealName",
    "mealDate",
    "mealType",
    "mealIngredients",
    "mealNotes",
    "mealList",
    "pantryMealIdeas",
    "addMeal"
  ],
  "gallery": [
    "galleryCount",
    "gallerySearch",
    "gallerySort",
    "galleryGroups",
    "imageDialog",
    "largeImage",
    "largeImageMeta",
    "closeImage"
  ],
  "reports": [
    "reportMetrics",
    "wasteReport",
    "savingsReport",
    "purchaseReport",
    "exportCsv",
    "addWaste"
  ],
  "library": [
    "featureSearch",
    "featureLibrary"
  ],
  "settings": [
    "dataHealth",
    "settingsForm",
    "householdName",
    "currency",
    "confirmDelete",
    "exportBackup",
    "importBackup",
    "backupFile",
    "backupFeedback",
    "resetData"
  ]
};
const errors = [];
const exists = async path => access(join(ROOT,path)).then(()=>true).catch(()=>false);

for (const [key,file] of Object.entries(PAGES)) {
  const html = await readFile(join(ROOT,file),'utf8').catch(()=>null);
  if (!html) { errors.push(`Página ausente: ${file}`); continue; }
  if (!html.includes(`<body data-page="${key}">`)) errors.push(`${file}: data-page incorreto`);
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]));
  for (const id of REQUIRED[key]) if (!ids.has(id)) errors.push(`${file}: elemento obrigatório #${id} ausente`);
  if (!html.includes('./js/boot.js?v=3.2.0')) errors.push(`${file}: boot.js não está atualizado`);
  if (!html.includes('./css/styles.css?v=3.2.0')) errors.push(`${file}: CSS não está versionado`);
  for (const [,href] of html.matchAll(/href="([^"]+\.html)"/g)) {
    if (!(await exists(href))) errors.push(`${file}: link quebrado para ${href}`);
  }
}

for (const path of [
  'css/styles.css','js/boot.js','js/app.js',
  'js/modules/store.js','js/modules/services.js','sw.js',
  'manifest.webmanifest'
]) if (!(await exists(path))) errors.push(`Arquivo obrigatório ausente: ${path}`);

const app = await readFile(join(ROOT,'js/app.js'),'utf8');
const featureStart = app.indexOf('const FEATURES=[');
const featureEnd = app.indexOf(String.fromCharCode(10)+'];',featureStart);
const featureBlock = app.slice(featureStart,featureEnd);
const featureCount = featureBlock.split("['").length - 1;
if (featureCount !== 100) errors.push(`A biblioteca deveria conter 100 recursos; encontrados: ${featureCount}`);

const sw = await readFile(join(ROOT,'sw.js'),'utf8');
for (const file of Object.values(PAGES)) if (!sw.includes(`./${file}`)) errors.push(`Service worker sem cache de ${file}`);

if (errors.length) {
  console.error('Validação reprovada:\\n- '+errors.join('\\n- '));
  process.exit(1);
}
console.log(`Validação aprovada: 11 páginas, 100 recursos, links internos e recursos compartilhados verificados.`);
