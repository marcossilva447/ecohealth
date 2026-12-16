import assert from 'node:assert/strict';
import { LocalStore } from '../js/modules/store.js';
import { BudgetService, PantryService, PriceService } from '../js/modules/services.js';

const values = new Map();
globalThis.localStorage = {
  getItem:key=>values.has(key)?values.get(key):null,
  setItem:(key,value)=>values.set(key,String(value)),
  removeItem:key=>values.delete(key)
};

const store = new LocalStore('eco-health-test','eco-health-legacy-test');
const state = store.load();
state.pantry.push({id:'lot-1',name:'Arroz',quantity:2,unit:'kg',minimum:3,expiry:'2099-12-31'});
state.expenses.push({id:'expense-1',name:'Compra',amount:50,date:new Date().toISOString().slice(0,10)});
state.priceRecords.push({id:'price-1',product:'Arroz',store:'Mercado A',price:25,packQty:5,unit:'kg',date:'2026-01-01'});
store.save(state);

const restored = store.normalize(JSON.parse(values.get('eco-health-test')));
assert.equal(restored.pantry[0].name,'Arroz');
assert.equal(restored.pantry[0].minimum,3);
assert.equal(new PantryService(restored).total('Arroz'),2);
assert.ok(new BudgetService(restored).status().spent>=50);
assert.equal(new PriceService(restored).unitPrice(restored.priceRecords[0]),5);

const legacy = store.normalize({
  version:3,
  products:null,
  pantry:[{product:'Feijão',qty:1,unit:'kg'}],
  expenses:null,
  settings:{monthlyLimit:300}
});
assert.equal(legacy.pantry[0].name,'Feijão');
assert.equal(legacy.pantry[0].quantity,1);
assert.equal(legacy.settings.monthlyLimit,300);

console.log('Smoke tests aprovados: persistência, normalização, estoque, orçamento e preço unitário.');
