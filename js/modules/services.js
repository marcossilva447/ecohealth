export const uid=()=>crypto.randomUUID?crypto.randomUUID():`${Date.now()}-${Math.random().toString(16).slice(2)}`;
export const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
export const money=n=>Number(n||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
export const dateBR=s=>s?new Date(`${s}T12:00:00`).toLocaleDateString('pt-BR'):'Sem data';
export const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export class BudgetService {
 constructor(state){this.s=state;}
 monthExpenses(){const month=today().slice(0,7);return this.s.expenses.filter(e=>(e.date||'').slice(0,7)===month).reduce((a,e)=>a+Number(e.amount||0),0);}
 status(){const limit=Number(this.s.settings.monthlyLimit)||0,spent=this.monthExpenses(),pct=limit?spent/limit*100:0;return {limit,spent,pct,remaining:limit-spent,state:!limit?'unset':pct>100?'over':pct>=Number(this.s.settings.threshold||80)?'warning':'safe'};}
}
export class PantryService {
 constructor(state){this.s=state;}
 total(name){return this.s.pantry.filter(x=>x.name.toLowerCase()===name.toLowerCase()).reduce((a,x)=>a+Number(x.quantity||0),0);}
 expiring(days=7){const end=new Date();end.setDate(end.getDate()+days);const iso=end.toISOString().slice(0,10);return this.s.pantry.filter(x=>x.expiry&&x.expiry<=iso).sort((a,b)=>a.expiry.localeCompare(b.expiry));}
 consume(id,qty){const lot=this.s.pantry.find(x=>x.id===id);if(!lot||qty<=0||qty>Number(lot.quantity))return false;lot.quantity=Number(lot.quantity)-qty;return true;}
}
export class PriceService {
 constructor(state){this.s=state;}
 canonicalUnit(unit='un'){const u=String(unit||'un').toLowerCase();return ['g','kg'].includes(u)?'kg':['ml','l'].includes(u)?'L':'un';}
 unitPrice(record){const q=Number(record.packQty)||1,u=String(record.unit||'un').toLowerCase(),factor=['g','ml'].includes(u)?.001:1;return Number(record.price||0)/(q*factor);}
 compare(product){const rows=this.s.priceRecords.filter(r=>r.product.toLowerCase()===product.toLowerCase());const latest=new Map();rows.forEach(r=>{const k=r.store.toLowerCase();if(!latest.has(k)||latest.get(k).date<r.date)latest.set(k,r);});return [...latest.values()].sort((a,b)=>this.unitPrice(a)-this.unitPrice(b));}
}
export class PhotoService {
 static compress(file,max=1100){return new Promise((resolve,reject)=>{if(!file?.type?.startsWith('image/'))return reject(new Error('Arquivo não é uma imagem.'));const reader=new FileReader();reader.onerror=reject;reader.onload=()=>{const img=new Image();img.onerror=reject;img.onload=()=>{const scale=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*scale);c.height=Math.round(img.height*scale);c.getContext('2d').drawImage(img,0,0,c.width,c.height);resolve(c.toDataURL('image/jpeg',.72));};img.src=reader.result;};reader.readAsDataURL(file);});}
}
