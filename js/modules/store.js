export class LocalStore {
  constructor(key='eco_health_v3', legacyKey='preco_a_preco_v2') { this.key=key; this.legacyKey=legacyKey; }
  defaults(){ return {version:3,products:[],markets:[],priceRecords:[],pantry:[],shopping:[],expenses:[],meals:[],waste:[],settings:{monthlyLimit:0,threshold:80,householdName:'Minha casa',currency:'BRL',confirmDelete:true},legacyArchive:null,createdAt:new Date().toISOString()}; }
  load(){
    try { const current=JSON.parse(localStorage.getItem(this.key)); if(current?.version===3) return this.normalize(current); } catch(e){ console.warn('Falha ao ler dados ECO & HEALTH',e); }
    try { const old=JSON.parse(localStorage.getItem(this.legacyKey)); if(old && Array.isArray(old.records)) return this.normalize(this.migrate(old)); } catch(e){ console.warn('Falha ao migrar dados antigos',e); }
    return this.defaults();
  }
  normalize(d){const base=this.defaults();return {...base,...d,settings:{...base.settings,...(d.settings||{})},products:d.products||[],markets:d.markets||[],priceRecords:d.priceRecords||d.records||[],pantry:d.pantry||d.lots||[],shopping:d.shopping||[],expenses:d.expenses||d.purchaseExpenses||[],meals:d.meals||[],waste:d.waste||[]};}
  migrate(old){
    const d=this.defaults();d.markets=(old.markets||[]).map(m=>({...m}));
    d.priceRecords=(old.records||[]).map(r=>({id:r.id||crypto.randomUUID(),product:r.productId,store:(old.markets||[]).find(m=>m.id===r.marketId)?.name||'Mercado não identificado',price:Number(r.price)||0,packQty:this.packQty(r.unit),unit:this.unit(r.unit),date:r.date,photo:r.photo||'',note:r.note||''}));
    d.pantry=(old.lots||[]).map(l=>({id:l.id||crypto.randomUUID(),name:l.product,category:this.category(l.product),quantity:l.remaining??l.qty??0,unit:old.inventory?.[l.product]?.unit||'un',expiry:l.expiry||'',location:'Despensa',brand:'',createdAt:l.createdAt||new Date().toISOString()}));
    Object.entries(old.inventory||{}).forEach(([name,item])=>{if(!d.pantry.some(l=>l.name===name)&&Number(item.stock)>0)d.pantry.push({id:crypto.randomUUID(),name,category:this.category(name),quantity:Number(item.stock),unit:item.unit||'un',expiry:'',location:'Despensa',brand:'',createdAt:new Date().toISOString()});});
    d.expenses=(old.purchaseExpenses||[]).map(x=>({id:x.id||crypto.randomUUID(),name:'Compra confirmada',amount:Number(x.amount)||0,category:'Alimentação',date:x.date||new Date().toISOString().slice(0,10)}));
    d.waste=(old.waste||[]).map(x=>({...x}));d.settings.monthlyLimit=Number(old.settings?.monthlyBudget)||0;d.settings.threshold=80;
    d.products=[...new Set([...(old.records||[]).map(r=>r.productId),...Object.keys(old.inventory||{})])].filter(Boolean).map(name=>({id:crypto.randomUUID(),name,category:this.category(name),weeklyUse:old.inventory?.[name]?.weeklyNeed??null,unit:old.inventory?.[name]?.unit||'un'}));
    d.shopping=(old.smartPlan?.items||[]).map(x=>({id:crypto.randomUUID(),name:x.name,category:x.category||this.category(x.name),quantity:x.quantity,unit:x.unit||'un',estimated:0,priority:'Normal',done:false}));
    d.settings.weeklyBudget=Number(old.settings?.weeklyBudget)||0;
    d.legacyArchive={promotions:old.promotions||[],consumption:old.consumption||[],priceTargets:Object.entries(old.inventory||{}).filter(([,v])=>v.targetPrice).map(([product,v])=>({product,targetPrice:v.targetPrice})),smartPlan:old.smartPlan||null};
    d.migratedFrom='preco_a_preco_v2';return d;
  }
  packQty(label=''){const m=String(label).match(/[\d,.]+/);return m?Number(m[0].replace(',','.')):1;}
  unit(label=''){const s=String(label).toLowerCase();return s.includes('kg')?'kg':s.includes('ml')?'ml':s.includes('l')?'L':s.includes('g')?'g':'un';}
  category(name=''){const s=String(name).toLowerCase();if(/arroz|feijão|lentilha|grão/.test(s))return 'Grãos e massas';if(/macarrão|massa/.test(s))return 'Grãos e massas';if(/frango|carne|peixe|ovo|sardinha/.test(s))return 'Proteínas';if(/tomate|cenoura|chuchu|abobrinha|repolho|alface|cebola|alho|pepino|brócolis|abóbora|couve/.test(s))return 'Legumes e verduras';if(/banana|laranja|mamão|maçã|fruta/.test(s))return 'Frutas';return 'Outros';}
  save(data){try{localStorage.setItem(this.key,JSON.stringify(data));return true;}catch(e){throw new Error('Armazenamento local cheio. Exporte um backup e remova fotos muito grandes.');}}
  export(data){const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`eco-health-backup-${new Date().toISOString().slice(0,10)}.json`;a.click();URL.revokeObjectURL(url);}
}
