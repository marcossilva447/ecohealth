const makeId=()=>globalThis.crypto?.randomUUID?.()||`${Date.now()}-${Math.random().toString(16).slice(2)}`;
const asArray=value=>Array.isArray(value)?value:[];

export class LocalStore {
  constructor(key='eco_health_v3', legacyKey='preco_a_preco_v2') { this.key=key; this.legacyKey=legacyKey; }
  defaults(){ return {version:3,products:[],markets:[],priceRecords:[],pantry:[],shopping:[],expenses:[],meals:[],waste:[],settings:{monthlyLimit:0,threshold:80,householdName:'Minha casa',currency:'BRL',confirmDelete:true},legacyArchive:null,createdAt:new Date().toISOString()}; }
  load(){
    try { const current=JSON.parse(localStorage.getItem(this.key)); if(current?.version===3) return this.normalize(current); } catch(e){ console.warn('Falha ao ler dados ECO & HEALTH',e); }
    try { const old=JSON.parse(localStorage.getItem(this.legacyKey)); if(old && Array.isArray(old.records)) return this.normalize(this.migrate(old)); } catch(e){ console.warn('Falha ao migrar dados antigos',e); }
    return this.defaults();
  }
  normalize(data){
    const base=this.defaults();
    const normalized={
      ...base,
      ...data,
      settings:{...base.settings,...(data?.settings||{})},
      products:asArray(data?.products),
      markets:asArray(data?.markets),
      priceRecords:asArray(data?.priceRecords||data?.records),
      pantry:asArray(data?.pantry||data?.lots),
      shopping:asArray(data?.shopping),
      expenses:asArray(data?.expenses||data?.purchaseExpenses),
      meals:asArray(data?.meals),
      waste:asArray(data?.waste)
    };
    normalized.products=normalized.products.filter(Boolean).map(item=>({
      ...item,id:item.id||makeId(),name:String(item.name||item.product||'').trim(),
      category:item.category||this.category(item.name||item.product||'')
    })).filter(item=>item.name);
    normalized.pantry=normalized.pantry.filter(Boolean).map(item=>({
      ...item,id:item.id||makeId(),name:String(item.name||item.product||'').trim(),
      category:item.category||this.category(item.name||item.product||''),
      quantity:Number(item.quantity??item.remaining??item.qty)||0,
      unit:item.unit||'un',minimum:Math.max(0,Number(item.minimum)||0),
      location:item.location||'Despensa'
    })).filter(item=>item.name);
    normalized.priceRecords=normalized.priceRecords.filter(Boolean).map(item=>({
      ...item,id:item.id||makeId(),product:String(item.product||item.productId||'').trim(),
      store:String(item.store||'Mercado não identificado'),price:Number(item.price)||0,
      packQty:Number(item.packQty)||1,unit:item.unit||'un',date:item.date||''
    })).filter(item=>item.product);
    normalized.shopping=normalized.shopping.filter(Boolean).map(item=>({
      ...item,id:item.id||makeId(),name:String(item.name||item.product||'').trim(),
      category:item.category||this.category(item.name||item.product||''),
      done:Boolean(item.done),estimated:Number(item.estimated)||0
    })).filter(item=>item.name);
    normalized.expenses=normalized.expenses.filter(Boolean).map(item=>({
      ...item,id:item.id||makeId(),name:String(item.name||'Despesa'),
      amount:Number(item.amount)||0,category:item.category||'Outros',date:item.date||''
    }));
    return normalized;
  }
  migrate(old){
    const d=this.defaults();d.markets=(old.markets||[]).map(m=>({...m}));
    d.priceRecords=(old.records||[]).map(r=>({id:r.id||makeId(),product:r.productId,store:(old.markets||[]).find(m=>m.id===r.marketId)?.name||'Mercado não identificado',price:Number(r.price)||0,packQty:this.packQty(r.unit),unit:this.unit(r.unit),date:r.date,photo:r.photo||'',note:r.note||''}));
    d.pantry=(old.lots||[]).map(l=>({id:l.id||makeId(),name:l.product,category:this.category(l.product),quantity:l.remaining??l.qty??0,unit:old.inventory?.[l.product]?.unit||'un',expiry:l.expiry||'',location:'Despensa',brand:'',createdAt:l.createdAt||new Date().toISOString()}));
    Object.entries(old.inventory||{}).forEach(([name,item])=>{if(!d.pantry.some(l=>l.name===name)&&Number(item.stock)>0)d.pantry.push({id:makeId(),name,category:this.category(name),quantity:Number(item.stock),unit:item.unit||'un',expiry:'',location:'Despensa',brand:'',createdAt:new Date().toISOString()});});
    d.expenses=(old.purchaseExpenses||[]).map(x=>({id:x.id||makeId(),name:'Compra confirmada',amount:Number(x.amount)||0,category:'Alimentação',date:x.date||new Date().toISOString().slice(0,10)}));
    d.waste=(old.waste||[]).map(x=>({...x}));d.settings.monthlyLimit=Number(old.settings?.monthlyBudget)||0;d.settings.threshold=80;
    d.products=[...new Set([...(old.records||[]).map(r=>r.productId),...Object.keys(old.inventory||{})])].filter(Boolean).map(name=>({id:makeId(),name,category:this.category(name),weeklyUse:old.inventory?.[name]?.weeklyNeed??null,unit:old.inventory?.[name]?.unit||'un'}));
    d.shopping=(old.smartPlan?.items||[]).map(x=>({id:makeId(),name:x.name,category:x.category||this.category(x.name),quantity:x.quantity,unit:x.unit||'un',estimated:0,priority:'Normal',done:false}));
    d.settings.weeklyBudget=Number(old.settings?.weeklyBudget)||0;
    d.legacyArchive={promotions:old.promotions||[],consumption:old.consumption||[],priceTargets:Object.entries(old.inventory||{}).filter(([,v])=>v.targetPrice).map(([product,v])=>({product,targetPrice:v.targetPrice})),smartPlan:old.smartPlan||null};
    d.migratedFrom='preco_a_preco_v2';return d;
  }
  packQty(label=''){const m=String(label).match(/[\d,.]+/);return m?Number(m[0].replace(',','.')):1;}
  unit(label=''){const s=String(label).toLowerCase();return s.includes('kg')?'kg':s.includes('ml')?'ml':s.includes('l')?'L':s.includes('g')?'g':'un';}
  category(name=''){const s=String(name).toLowerCase();if(/arroz|feijão|lentilha|grão/.test(s))return 'Grãos e massas';if(/macarrão|massa/.test(s))return 'Grãos e massas';if(/frango|carne|peixe|ovo|sardinha/.test(s))return 'Proteínas';if(/tomate|cenoura|chuchu|abobrinha|repolho|alface|cebola|alho|pepino|brócolis|abóbora|couve/.test(s))return 'Legumes e verduras';if(/banana|laranja|mamão|maçã|fruta/.test(s))return 'Frutas';return 'Outros';}
  save(data){try{localStorage.setItem(this.key,JSON.stringify(data));return true;}catch(e){throw new Error('Armazenamento local cheio. Exporte um backup e remova fotos muito grandes.');}}
  export(data){
    const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob);
    const anchor=document.createElement('a');
    anchor.href=url;
    anchor.download=`eco-health-backup-${new Date().toISOString().slice(0,10)}.json`;
    anchor.hidden=true;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1500);
  }
}
