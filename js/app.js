import {LocalStore} from './modules/store.js?v=3.2.0';
import {BudgetService,PantryService,PriceService,PhotoService,uid,today,money,dateBR,escapeHTML} from './modules/services.js?v=3.2.0';

const CATEGORIES=['Grãos e massas','Proteínas','Legumes e verduras','Frutas','Laticínios','Padaria','Higiene','Limpeza','Bebidas','Outros'];
const PAGES={overview:'Visão geral',planning:'Planejamento',pantry:'Minha despensa',shopping:'Lista de compras',prices:'Inteligência de preços',budget:'Orçamento',meals:'Alimentação',gallery:'Galeria de comprovantes',reports:'Relatórios',library:'Central de recursos',settings:'Configurações'};
const FEATURES=[
['Planejamento','Planejamento semanal','Organize a necessidade de compra em ciclos semanais.','planning'],['Planejamento','Planejamento quinzenal','Amplie o horizonte de previsão para duas semanas.','planning'],['Planejamento','Planejamento mensal','Projete necessidades para até trinta dias.','planning'],['Planejamento','Cálculo de reposição','Desconte o estoque da necessidade estimada.','planning'],['Planejamento','Lista baseada em estoque','Gere itens de compra a partir de saldo baixo.','planning'],['Planejamento','Consumo médio configurável','Use seu próprio consumo, sem estimativas ocultas.','planning'],['Planejamento','Data planejada da compra','Organize a próxima ida ao mercado.','planning'],['Planejamento','Calendário de refeições','Considere refeições já planejadas.','meals'],['Planejamento','Previsão de falta','Identifique itens que podem acabar primeiro.','planning'],['Planejamento','Impressão do planejamento','Leve a lista para o mercado em papel.','shopping'],
['Despensa','Cadastro de produtos','Registre itens e categorias da casa.','pantry'],['Despensa','Controle por lote','Mantenha entradas separadas por validade.','pantry'],['Despensa','Quantidade disponível','Acompanhe saldo por produto.','pantry'],['Despensa','Local de armazenamento','Separe despensa, geladeira, freezer e armário.','pantry'],['Despensa','Alertas de validade','Veja o que vence em breve.','pantry'],['Despensa','Ordenação FEFO','Priorize o lote que vence primeiro.','pantry'],['Despensa','Histórico de entrada','Consulte lotes adicionados.','pantry'],['Despensa','Baixa por consumo','Desconte itens usados do estoque.','pantry'],['Despensa','Baixa por desperdício','Registre perdas e reduza o saldo.','reports'],['Despensa','Pesquisa de produtos','Localize rapidamente itens cadastrados.','pantry'],
['Compras','Lista de compras ativa','Mantenha uma lista principal.','shopping'],['Compras','Categorias de compra','Agrupe itens por setor.','shopping'],['Compras','Quantidade desejada','Defina quanto pretende comprar.','shopping'],['Compras','Prioridade de compra','Marque itens urgentes ou adiáveis.','shopping'],['Compras','Preço estimado','Projete o custo antes de sair.','shopping'],['Compras','Total estimado da cesta','Some os valores informados.','shopping'],['Compras','Marcação de itens comprados','Acompanhe o progresso da compra.','shopping'],['Compras','Limpeza de concluídos','Retire itens finalizados da lista.','shopping'],['Compras','Lista imprimível','Imprima a lista atual.','shopping'],['Compras','Lista gerada pelo estoque','Evite duplicar o que já existe em casa.','planning'],
['Preços','Registro por mercado','Compare observações de diferentes lojas.','prices'],['Preços','Histórico por produto','Consulte registros anteriores.','prices'],['Preços','Comparação por unidade','Normalize tamanhos de embalagens.','prices'],['Preços','Menor custo unitário','Identifique a opção mais econômica.','prices'],['Preços','Comparação entre marcas','Compare produtos semelhantes.','prices'],['Preços','Registro fotográfico','Anexe imagem da etiqueta ou oferta.','prices'],['Preços','Galeria de comprovantes','Consulte fotos por produto.','gallery'],['Preços','Data da observação','Mantenha a referência temporal.','prices'],['Preços','Pesquisa por mercado','Filtre registros pelo estabelecimento.','prices'],['Preços','Variação de preço','Compare o histórico disponível.','reports'],
['Orçamento','Limite mensal','Defina o teto de gastos domésticos.','budget'],['Orçamento','Limite de alerta','Escolha quando receber aviso visual.','budget'],['Orçamento','Indicador verde, amarelo e vermelho','Visualize a situação do mês.','budget'],['Orçamento','Registro de despesas','Lance gastos efetivamente realizados.','budget'],['Orçamento','Categorias de despesas','Separe alimentação, higiene e outros.','budget'],['Orçamento','Saldo disponível','Veja quanto resta do limite.','budget'],['Orçamento','Percentual utilizado','Acompanhe o consumo do orçamento.','budget'],['Orçamento','Histórico mensal','Consulte despesas lançadas.','reports'],['Orçamento','Projeção simples','Compare ritmo atual com limite mensal.','budget'],['Orçamento','Separação entre pesquisa e gasto','Preço observado não vira despesa automaticamente.','budget'],
['Alimentação','Agenda de refeições','Planeje almoço, jantar e outras refeições.','meals'],['Alimentação','Ingredientes por refeição','Registre os componentes de cada prato.','meals'],['Alimentação','Reaproveitamento de ingredientes','Planeje refeições com o que já existe.','meals'],['Alimentação','Registro de preparo','Anote como preparar cada refeição.','meals'],['Alimentação','Notas culinárias','Guarde observações e adaptações.','meals'],['Alimentação','Agenda por data','Organize o cardápio ao longo da semana.','meals'],['Alimentação','Sugestões pela despensa','Veja combinações com itens cadastrados.','meals'],['Alimentação','Dia de sobras','Reserve espaço para aproveitar preparos.','meals'],['Alimentação','Controle de porções (anotação)','Registre porções no campo de observações.','meals'],['Alimentação','Lista de ingredientes faltantes','Use ingredientes da refeição para revisar compras.','meals'],
['Galeria e evidências','Galeria por produto','Agrupe fotos por item pesquisado.','gallery'],['Galeria e evidências','Ampliação de imagens','Abra comprovantes em tamanho maior.','gallery'],['Galeria e evidências','Metadados do preço','Exiba valor, data e mercado.','gallery'],['Galeria e evidências','Busca na galeria','Filtre por produto ou loja.','gallery'],['Galeria e evidências','Ordenação por data','Veja as imagens recentes primeiro.','gallery'],['Galeria e evidências','Ordenação por preço','Localize a evidência de menor valor.','gallery'],['Galeria e evidências','Compressão de imagem','Reduza tamanho antes de armazenar.','prices'],['Galeria e evidências','Vínculo com registro','Mantenha foto ligada ao preço original.','gallery'],['Galeria e evidências','Consulta histórica','Recupere imagens de registros antigos.','gallery'],['Galeria e evidências','Backup de imagens','Inclua fotos no backup JSON.','settings'],
['Relatórios','Resumo de estoque','Conte os lotes cadastrados.','reports'],['Relatórios','Resumo de despesas','Some gastos por período.','reports'],['Relatórios','Desperdício registrado','Acompanhe perdas anotadas.','reports'],['Relatórios','Comparativo de mercados','Compare preços observados por loja.','prices'],['Relatórios','Histórico de compras','Consulte despesas registradas.','reports'],['Relatórios','Exportação CSV','Exporte registros de preços para planilha.','reports'],['Relatórios','Exportação JSON','Gere cópia integral dos dados.','settings'],['Relatórios','Integridade de dados','Confira quantidade de registros locais.','settings'],['Relatórios','Indicadores de economia potencial','Compare diferenças de preços disponíveis.','reports'],['Relatórios','Transparência de cobertura','Evite conclusões sem dados suficientes.','reports'],
['Casa e organização','Mercados favoritos (cadastro livre)','Reutilize nomes de lojas nos registros.','prices'],['Casa e organização','Produtos recorrentes','Mantenha produtos comuns cadastrados.','pantry'],['Casa e organização','Itens de higiene','Acompanhe categorias não alimentares.','pantry'],['Casa e organização','Itens de limpeza','Controle produtos de uso doméstico.','pantry'],['Casa e organização','Nome do domicílio','Personalize o ambiente de uso.','settings'],['Casa e organização','Preferências de armazenamento','Escolha como os dados ficam organizados.','settings'],['Casa e organização','Pesquisa global por produto','Localize itens na despensa e nos preços.','pantry'],['Casa e organização','Rotina de reposição','Use ciclos de planejamento.','planning'],['Casa e organização','Controle de compras adiáveis','Marque prioridade baixa na lista.','shopping'],['Casa e organização','Notas de compra','Adicione detalhes ao registro de preço.','prices'],
['Privacidade e continuidade','Funcionamento offline','Use o app sem conexão após carregamento.','settings'],['Privacidade e continuidade','Armazenamento local','Mantenha os registros no navegador.','settings'],['Privacidade e continuidade','Backup manual','Exporte seus dados quando desejar.','settings'],['Privacidade e continuidade','Restauração de backup','Recupere os dados de um arquivo JSON.','settings'],['Privacidade e continuidade','Migração da versão anterior','Importe automaticamente dados legados no primeiro acesso.','settings'],['Privacidade e continuidade','Confirmação de exclusão','Evite remoções acidentais.','settings'],['Privacidade e continuidade','Interface responsiva','Use em celular, tablet ou computador.','settings'],['Privacidade e continuidade','Atalho de navegação','Acesse módulos pelo menu lateral.','overview'],['Privacidade e continuidade','Pesquisa de recursos','Encontre ferramentas pelo nome.','library'],['Privacidade e continuidade','Aplicativo instalável (PWA)','Adicione à tela inicial em navegadores compatíveis.','settings']
];

export class EcoHealthApp {
  constructor(){
    this.page=document.body.dataset.page||'overview';
    this.store=new LocalStore();
    this.state=this.store.load();
    this.budget=new BudgetService(this.state);
    this.pantry=new PantryService(this.state);
    this.prices=new PriceService(this.state);
    this.pricePhoto='';
    this.validatePageStructure();
    this.bind();
    this.populate();
    this.renderAll();
    this.registerPWA();
  }
 $(id){return document.getElementById(id)}
  save(){
    try{
      this.store.save(this.state);
      this.budget=new BudgetService(this.state);
      this.pantry=new PantryService(this.state);
      this.prices=new PriceService(this.state);
      this.renderAll();
      return true;
    }catch(error){
      console.error('[ECO & HEALTH] Falha ao salvar ou atualizar a interface:',error);
      this.toast(error?.message||'Não foi possível salvar os dados.');
      return false;
    }
  }
  toast(message){
    const el=this.$('toast');
    if(!el){console.info('[ECO & HEALTH]',message);return;}
    el.textContent=String(message||'');
    el.classList.add('show');
    clearTimeout(this.toastTimer);
    this.toastTimer=setTimeout(()=>el.classList.remove('show'),3200);
  }
 confirm(message){return this.state.settings.confirmDelete===false||window.confirm(message)}
  go(page){
    const targets={overview:'index.html',planning:'planejamento.html',pantry:'despensa.html',shopping:'compras.html',prices:'precos.html',budget:'orcamento.html',meals:'alimentacao.html',gallery:'galeria.html',reports:'relatorios.html',library:'recursos.html',settings:'configuracoes.html'};
    const target=targets[page];
    if(target) window.location.assign(new URL(target,document.baseURI).href);
  }
  bind(){
    const guard=(label,fn)=>(event)=>{
      try{
        const result=fn(event);
        if(result&&typeof result.then==='function') result.catch(error=>this.handleError(label,error));
        return result;
      }catch(error){
        this.handleError(label,error);
      }
    };
    const on=(id,event,fn)=>{
      const el=this.$(id);
      if(el)el.addEventListener(event,guard(`${id} (${event})`,fn));
    };

    on('mobileMenu','click',()=>this.$('sidebar')?.classList.toggle('open'));
    on('quickBackup','click',()=>this.store.export(this.state));
    document.addEventListener('click',guard('navegação',event=>{
      const target=event.target instanceof Element?event.target.closest('[data-go]'):null;
      if(target&&target.dataset.go){event.preventDefault();this.go(target.dataset.go);}
    }));

    if(this.page==='planning'){
      on('generateList','click',()=>this.generateShopping());
      on('planDays','change',()=>this.renderPlanning());
    }
    if(this.page==='pantry'){
      on('openLotForm','click',()=>{
        const dialog=this.$('itemDialog');
        if(typeof dialog.showModal==='function')dialog.showModal();
        else dialog.setAttribute('open','');
      });
      on('lotForm','submit',event=>{event.preventDefault();this.addLot();});
      on('pantrySearch','input',()=>this.renderPantry());
      ['pantryCategory','pantryLocation','pantrySort'].forEach(id=>on(id,'change',()=>this.renderPantry()));
    }
    if(this.page==='shopping'){
      on('shoppingForm','submit',event=>{event.preventDefault();this.addShoppingItem();});
      on('addShoppingItem','click',()=>{
        const input=this.$('shopName');
        input?.scrollIntoView({behavior:'smooth',block:'center'});
        input?.focus({preventScroll:true});
        this.toast('Preencha o formulário para adicionar o produto.');
      });
      on('clearChecked','click',()=>{this.state.shopping=this.state.shopping.filter(item=>!item.done);this.save();});
      on('printList','click',()=>window.print());
      on('confirmShopping','click',()=>this.confirmShoppingPurchase());
    }
    if(this.page==='prices'){
      on('openPriceForm','click',()=>{
        const input=this.$('priceProduct');
        input?.scrollIntoView({behavior:'smooth',block:'center'});
        input?.focus({preventScroll:true});
        this.toast('Preencha os dados do preço no formulário.');
      });
      on('priceForm','submit',event=>{event.preventDefault();this.addPrice();});
      on('pricePhoto','change',event=>this.previewPricePhoto(event));
      on('priceSearch','input',()=>this.renderPriceHistory());
      on('closeImage','click',()=>this.$('imageDialog')?.close());
    }
    if(this.page==='budget'){
      on('budgetForm','submit',event=>{
        event.preventDefault();
        this.state.settings.monthlyLimit=Number(this.$('monthlyLimit').value)||0;
        this.state.settings.threshold=Number(this.$('budgetThreshold').value)||80;
        this.save();
        this.toast('Orçamento atualizado.');
      });
      on('expenseForm','submit',event=>{event.preventDefault();this.addExpense();});
      on('addExpense','click',()=>{
        const input=this.$('expenseName');
        input?.scrollIntoView({behavior:'smooth',block:'center'});
        input?.focus({preventScroll:true});
        this.toast('Preencha o nome da despesa e o valor.');
      });
    }
    if(this.page==='meals'){
      on('mealForm','submit',event=>{event.preventDefault();this.addMeal();});
      on('addMeal','click',()=>{
        const input=this.$('mealName');
        input?.scrollIntoView({behavior:'smooth',block:'center'});
        input?.focus({preventScroll:true});
        this.toast('Preencha os dados da refeição.');
      });
    }
    if(this.page==='gallery'){
      on('gallerySearch','input',()=>this.renderGallery());
      on('gallerySort','change',()=>this.renderGallery());
      on('closeImage','click',()=>this.$('imageDialog')?.close());
    }
    if(this.page==='reports'){
      on('exportCsv','click',()=>this.exportCSV());
      on('addWaste','click',()=>this.registerWaste());
    }
    if(this.page==='library')on('featureSearch','input',()=>this.renderLibrary());
    if(this.page==='settings'){
      on('exportBackup','click',()=>this.store.export(this.state));
      on('importBackup','click',()=>this.$('backupFile')?.click());
      on('backupFile','change',event=>this.importBackup(event));
      on('settingsForm','submit',event=>{
        event.preventDefault();
        this.state.settings.householdName=this.$('householdName').value.trim()||'Minha casa';
        this.state.settings.currency=this.$('currency').value;
        this.state.settings.confirmDelete=this.$('confirmDelete').checked;
        this.save();
        this.toast('Preferências salvas.');
      });
      on('resetData','click',()=>this.reset());
    }
  }
  populate(){
    const opts=CATEGORIES.map(c=>`<option>${escapeHTML(c)}</option>`).join('');
    if(this.$('shopCategory'))this.$('shopCategory').innerHTML=opts;
    if(this.$('lotCategory'))this.$('lotCategory').innerHTML=opts;
    if(this.$('pantryCategory'))this.$('pantryCategory').innerHTML='<option value="all">Todas as categorias</option>'+opts;
    if(this.$('priceDate'))this.$('priceDate').value=today();
    if(this.$('planDate'))this.$('planDate').value=today();
    if(this.$('expenseDate'))this.$('expenseDate').value=today();
    if(this.$('mealDate'))this.$('mealDate').value=today();
    if(this.$('householdName'))this.$('householdName').value=this.state.settings.householdName||'Minha casa';
    if(this.$('currency'))this.$('currency').value=this.state.settings.currency||'BRL';
    if(this.$('confirmDelete'))this.$('confirmDelete').checked=this.state.settings.confirmDelete!==false;
    this.populateDynamic();
  }
  renderAll(){
    const label=this.$('todayLabel');
    if(label)label.textContent=new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'}).toUpperCase();
    this.populateDynamic();
    this.renderPage(this.page);
    this.updateBudgetChip();
  }
  populateDynamic(){
    const names=[...new Set([...this.state.products.map(p=>p.name),...this.state.pantry.map(p=>p.name),...this.state.priceRecords.map(p=>p.product)])].sort((a,b)=>a.localeCompare(b,'pt-BR'));
    if(this.$('allProducts'))this.$('allProducts').innerHTML=names.map(n=>`<option value="${escapeHTML(n)}">`).join('');
    if(this.$('productOptions'))this.$('productOptions').innerHTML=names.map(n=>`<option value="${escapeHTML(n)}">`).join('');
    if(this.$('storeOptions'))this.$('storeOptions').innerHTML=[...new Set([...this.state.markets.map(x=>x.name),...this.state.priceRecords.map(x=>x.store)])].map(n=>`<option value="${escapeHTML(n)}">`).join('');
  }
  renderPage(page){
    const fn={overview:()=>this.renderOverview(),planning:()=>this.renderPlanning(),pantry:()=>this.renderPantry(),shopping:()=>this.renderShopping(),prices:()=>this.renderPrice(),budget:()=>this.renderBudget(),meals:()=>this.renderMeals(),gallery:()=>this.renderGallery(),reports:()=>this.renderReports(),library:()=>this.renderLibrary(),settings:()=>this.renderSettings()};
    fn[page]?.();
  }
  registerPWA(){
    if(!('serviceWorker' in navigator)||!location.protocol.startsWith('http'))return;
    navigator.serviceWorker.register('./sw.js?v=3.2.0',{updateViaCache:'none'})
      .then(registration=>registration.update().catch(()=>{}))
      .catch(error=>console.warn('[ECO & HEALTH] Service worker não registrado:',error));
  }
 renderOverview(){
  const b=this.budget.status(),products=new Set([...this.state.pantry.map(x=>x.name),...this.state.priceRecords.map(x=>x.product)]);
  const metrics=[['Produtos na despensa',products.size,'itens diferentes','▦'],['Lotes cadastrados',this.state.pantry.length,'entradas de estoque','◫'],['Itens na lista',this.state.shopping.filter(x=>!x.done).length,'pendentes','🛒'],['Gastos no mês',money(b.spent),'despesas lançadas','R$']];
  this.$('overviewMetrics').innerHTML=metrics.map((m,i)=>`<article class="metric-card"><div class="metric-top"><span>${m[0]}</span><i>${m[3]}</i></div><strong>${m[1]}</strong><small>${m[2]}</small></article>`).join('');
  const exp=this.pantry.expiring(7),low=this.lowStock();const insights=[];
  if(exp.length)insights.push(['warning',`${exp.length} lote(s) vencem nos próximos 7 dias.`,`Priorize: ${exp.slice(0,3).map(x=>x.name).join(', ')}.`, 'pantry']);
  if(low.length)insights.push(['info',`${low.length} produto(s) podem precisar de reposição.`,`Confira o saldo antes da próxima compra.`, 'planning']);
  if(!b.limit)insights.push(['neutral','Seu orçamento mensal ainda não foi definido.','Defina um limite para acompanhar o ritmo de gastos.','budget']);
  if(b.state==='over')insights.push(['danger','O orçamento mensal foi ultrapassado.',`Excesso registrado: ${money(Math.abs(b.remaining))}.`,'budget']);
  else if(b.state==='warning')insights.push(['warning','Você está próximo do limite mensal.',`Restam ${money(b.remaining)} no orçamento.`,'budget']);
  if(!insights.length)insights.push(['good','Tudo em ordem por enquanto.','Continue registrando estoque, preços e despesas para manter os indicadores úteis.','planning']);
  this.$('smartInsights').innerHTML=insights.map(x=>`<button class="insight ${x[0]}" data-go="${x[3]}"><span class="insight-icon">${x[0]==='danger'?'!':x[0]==='warning'?'◷':x[0]==='good'?'✓':'↗'}</span><span><b>${escapeHTML(x[1])}</b><small>${escapeHTML(x[2])}</small></span><i>→</i></button>`).join('');
  this.$('budgetOverview').innerHTML=this.budgetHTML();this.$('replenishmentPreview').innerHTML=low.length?low.slice(0,5).map(x=>`<div class="mini-row"><span>${escapeHTML(x.name)}</span><b>${x.quantity} ${escapeHTML(x.unit||'un')}</b></div>`).join(''):'<div class="empty-state compact-empty">Sem itens marcados para reposição. Informe o consumo semanal no planejamento.</div>';
  this.$('expiryPreview').innerHTML=exp.length?exp.slice(0,5).map(x=>`<div class="mini-row"><span>${escapeHTML(x.name)}</span><b class="expiry-text">${dateBR(x.expiry)}</b></div>`).join(''):'<div class="empty-state compact-empty">Nenhum lote com vencimento nos próximos 7 dias.</div>';
 }
 budgetHTML(){const b=this.budget.status();if(!b.limit)return '<div class="empty-state">Defina um limite mensal para visualizar seu progresso.</div>';return `<div class="budget-big"><strong>${money(b.spent)}</strong><span>de ${money(b.limit)}</span></div><div class="progress-track"><span class="${b.state}" style="width:${Math.min(100,b.pct)}%"></span></div><div class="budget-foot"><b class="status-${b.state}">${b.pct.toFixed(1).replace('.',',')}% utilizado</b><span>Saldo: ${money(b.remaining)}</span></div>`;}
 updateBudgetChip(){const b=this.budget.status(),el=this.$('budgetChip');el.className=`budget-chip ${b.state}`;el.textContent=b.limit?`${b.state==='safe'?'●':b.state==='warning'?'●':'●'} ${b.pct.toFixed(0)}% do orçamento`:'Definir orçamento';}
 lowStock(){const grouped=new Map();this.state.pantry.forEach(p=>{const x=grouped.get(p.name)||{name:p.name,quantity:0,unit:p.unit||'un',minimum:0};x.quantity+=Number(p.quantity)||0;x.minimum=Math.max(x.minimum,Number(p.minimum)||0);grouped.set(p.name,x);});return [...grouped.values()].filter(x=>x.minimum>0&&x.quantity<x.minimum);}
 renderPlanning(){const names=[...new Set(this.state.pantry.map(x=>x.name))].sort();this.$('consumptionEditor').innerHTML=names.length?`<div class="table-wrap"><table><thead><tr><th>Produto</th><th>Estoque</th><th>Consumo / semana</th><th>Unidade</th></tr></thead><tbody>${names.map(name=>{const lots=this.state.pantry.filter(x=>x.name===name),stock=lots.reduce((s,x)=>s+Number(x.quantity||0),0),p=this.state.products.find(x=>x.name===name)||{};return `<tr><td>${escapeHTML(name)}</td><td>${stock}</td><td><input class="table-input" type="number" min="0" step="any" data-weekly="${escapeHTML(name)}" value="${p.weeklyUse??''}" placeholder="Definir"></td><td>${escapeHTML(p.unit||lots[0]?.unit||'un')}</td></tr>`}).join('')}</tbody></table></div>`:'<div class="empty-state">Cadastre produtos na despensa para começar o planejamento.</div>';this.$('planningResult').innerHTML=this.state.lastPlan?.html||'<div class="empty-state">Informe consumo semanal e gere uma lista de reposição.</div>';this.$('weekPreview').innerHTML=this.state.meals.length?this.state.meals.slice().sort((a,b)=>a.date.localeCompare(b.date)).slice(0,7).map(m=>`<div class="mini-row"><span>${dateBR(m.date)} · ${escapeHTML(m.type)} · ${escapeHTML(m.name)}</span><b>${escapeHTML(m.ingredients||'')}</b></div>`).join(''):'<div class="empty-state">Nenhuma refeição planejada.</div>';}
  generateShopping(){
    document.querySelectorAll('[data-weekly]').forEach(input=>{
      const name=input.dataset.weekly;
      const product=this.state.products.find(item=>item.name===name)||{id:uid(),name,category:'Outros'};
      product.weeklyUse=Math.max(0,Number(input.value)||0);
      product.unit=this.state.pantry.find(item=>item.name===name)?.unit||product.unit||'un';
      if(!this.state.products.some(item=>item.name===name))this.state.products.push(product);
    });

    const days=Math.max(1,Number(this.$('planDays').value)||7);
    const configured=this.state.products.filter(product=>Number(product.weeklyUse)>0);
    const date=this.$('planDate').value||today();

    if(!this.state.pantry.length||!configured.length){
      this.state.lastPlan={
        date,days,items:[],
        html:`<div class="empty-state"><b>Falta configurar o consumo.</b><p>Cadastre os produtos na despensa e informe o consumo semanal de cada um. Depois, gere novamente a lista.</p><a class="btn btn-secondary" href="despensa.html">Abrir minha despensa</a></div>`
      };
      this.save();
      this.toast('Informe o consumo semanal dos produtos para calcular a reposição.');
      return;
    }

    const need=[];
    configured.forEach(product=>{
      const current=this.pantry.total(product.name);
      const target=Number(product.weeklyUse)*days/7;
      const short=Math.max(0,target-current);
      if(short>0)need.push({
        name:product.name,
        category:product.category||'Outros',
        quantity:Number(short.toFixed(3)),
        unit:product.unit||'un'
      });
    });

    this.state.lastPlan={
      date,days,items:need,
      html:need.length
        ?`<div class="plan-result"><div class="result-number">${need.length}</div><b>itens precisam de reposição</b>${need.map(item=>`<div class="mini-row"><span>${escapeHTML(item.name)}</span><b>${item.quantity} ${escapeHTML(item.unit)}</b></div>`).join('')}<button class="btn btn-primary" id="transferPlan" type="button">Adicionar à lista de compras</button></div>`
        :'<div class="success-note">Seu estoque cobre a necessidade informada para o período selecionado.</div>'
    };
    this.save();

    const transfer=this.$('transferPlan');
    if(transfer)transfer.addEventListener('click',()=>{
      const pending=new Set(this.state.shopping.filter(item=>!item.done).map(item=>item.name.toLowerCase()));
      let added=0;
      this.state.lastPlan.items.forEach(item=>{
        if(pending.has(item.name.toLowerCase()))return;
        this.state.shopping.push({...item,id:uid(),done:false,priority:'Alta',estimated:0});
        added++;
      });
      this.save();
      this.toast(added?`${added} produto(s) adicionados à lista.`:'Os itens sugeridos já estão na lista.');
      this.go('shopping');
    });
  }
 renderPantry(){const q=(this.$('pantrySearch').value||'').toLowerCase(),cat=this.$('pantryCategory').value||'all',loc=this.$('pantryLocation').value||'all',sort=this.$('pantrySort').value||'expiry';let rows=this.state.pantry.filter(x=>(x.name.toLowerCase().includes(q)||String(x.brand||'').toLowerCase().includes(q))&&(cat==='all'||x.category===cat)&&(loc==='all'||x.location===loc));rows.sort((a,b)=>sort==='name'?a.name.localeCompare(b.name):sort==='quantity'?Number(a.quantity)-Number(b.quantity):(a.expiry||'9999').localeCompare(b.expiry||'9999'));this.$('pantrySummary').innerHTML=`<span>${rows.length} lotes</span><span>${new Set(rows.map(x=>x.name)).size} produtos</span><span>${this.pantry.expiring(7).length} vencem em até 7 dias</span>`;this.$('pantryList').innerHTML=rows.length?rows.map(x=>`<article class="product-card"><div class="product-card-top"><span class="category-tag">${escapeHTML(x.category||'Outros')}</span><button class="more-btn" data-delete-lot="${x.id}" title="Excluir lote">×</button></div><h3>${escapeHTML(x.name)}</h3><div class="stock-amount">${Number(x.quantity).toLocaleString('pt-BR')} <small>${escapeHTML(x.unit||'un')}</small></div><div class="product-meta"><span>${escapeHTML(x.location||'Despensa')}</span><span>${x.expiry?`Validade ${dateBR(x.expiry)}`:'Sem validade informada'}</span></div><div class="product-actions"><button data-consume="${x.id}" class="text-btn">Dar baixa</button><button data-reorder="${escapeHTML(x.name)}" class="text-btn">Repor</button></div></article>`).join(''):'<div class="empty-state wide-empty">Nenhum produto encontrado. Adicione seu primeiro lote.</div>';this.$('pantryList').querySelectorAll('[data-delete-lot]').forEach(b=>b.addEventListener('click',()=>{if(this.confirm('Excluir este lote?')){this.state.pantry=this.state.pantry.filter(x=>x.id!==b.dataset.deleteLot);this.save();}}));this.$('pantryList').querySelectorAll('[data-consume]').forEach(b=>b.addEventListener('click',()=>this.consumeLot(b.dataset.consume)));this.$('pantryList').querySelectorAll('[data-reorder]').forEach(b=>b.addEventListener('click',()=>{this.state.shopping.push({id:uid(),name:b.dataset.reorder,category:'Outros',quantity:1,unit:'un',done:false,priority:'Normal',estimated:0});this.save();this.toast('Produto adicionado à lista.');}));}
  addLot(){
    const name=this.$('lotName').value.trim();
    const raw=this.$('lotQuantity').value.trim();
    const match=raw.match(/^([\d,.]+)\s*(.*)$/);
    if(!name||!match){this.toast('Informe produto e quantidade, por exemplo: 2 kg.');return;}
    const quantity=Number(match[1].replace(',','.'));
    if(!(quantity>0)){this.toast('Quantidade inválida.');return;}
    const unit=match[2]||'un';
    const category=this.$('lotCategory').value;
    const lot={
      id:uid(),name,category,quantity,unit,
      expiry:this.$('lotExpiry').value,
      location:this.$('lotLocation').value,
      brand:this.$('lotBrand').value.trim(),
      minimum:Math.max(0,Number(this.$('lotMinimum').value)||0),
      createdAt:new Date().toISOString()
    };
    this.state.pantry.push(lot);
    if(!this.state.products.some(product=>product.name.toLowerCase()===name.toLowerCase())){
      this.state.products.push({id:uid(),name,category,unit,weeklyUse:0});
    }
    if(!this.save())return;
    this.$('lotForm').reset();
    this.$('itemDialog')?.close();
    this.toast('Lote adicionado à despensa.');
  }
 consumeLot(id){const lot=this.state.pantry.find(x=>x.id===id);if(!lot)return;const amount=Number(prompt(`Quantidade a retirar de ${lot.name} (${lot.unit}). Saldo: ${lot.quantity}`));if(!(amount>0)||amount>lot.quantity)return;lot.quantity-=amount;this.save();this.toast('Baixa registrada.');}
 renderShopping(){const groups=[...new Set(this.state.shopping.map(x=>x.category||'Outros'))];this.$('shoppingList').innerHTML=this.state.shopping.length?groups.map(g=>`<div class="shopping-group"><h4>${escapeHTML(g)}</h4>${this.state.shopping.filter(x=>(x.category||'Outros')===g).map(x=>`<div class="shopping-row ${x.done?'is-done':''}"><input type="checkbox" data-check="${x.id}" ${x.done?'checked':''}><span class="shopping-name">${escapeHTML(x.name)} <small>${escapeHTML(x.quantity??'')} ${escapeHTML(x.unit||'')}</small></span><span class="priority priority-${x.priority==='Alta'?'high':x.priority==='Baixa'?'low':'normal'}">${escapeHTML(x.priority||'Normal')}</span><b>${x.estimated?money(x.estimated):'—'}</b><button class="more-btn" data-remove-shop="${x.id}">×</button></div>`).join('')}</div>`).join(''):'<div class="empty-state">Sua lista está vazia. Adicione produtos ou gere uma lista pelo planejamento.</div>';this.$('shoppingList').querySelectorAll('[data-check]').forEach(el=>el.addEventListener('change',()=>{const item=this.state.shopping.find(x=>x.id===el.dataset.check);if(item)item.done=el.checked;this.save();}));this.$('shoppingList').querySelectorAll('[data-remove-shop]').forEach(el=>el.addEventListener('click',()=>{this.state.shopping=this.state.shopping.filter(x=>x.id!==el.dataset.removeShop);this.save();}));const total=this.state.shopping.filter(x=>!x.done).reduce((a,x)=>a+Number(x.estimated||0),0);this.$('shoppingTotal').innerHTML=`<span>${this.state.shopping.filter(x=>!x.done).length} itens pendentes</span><strong>Estimativa ${money(total)}</strong>`;}
  confirmShoppingPurchase(){
    const checked=this.state.shopping.filter(item=>item.done);
    if(!checked.length){this.toast('Marque os itens comprados antes de confirmar.');return;}
    const raw=window.prompt('Informe o total efetivamente pago no cupom fiscal (R$):');
    if(raw===null)return;
    const cleaned=String(raw).trim().replace(/[^\d,.-]/g,'');
    const normalized=cleaned.includes(',')?cleaned.replace(/\./g,'').replace(',','.'):cleaned;
    const amount=Number(normalized);
    if(!(amount>0)){this.toast('Informe um total válido, por exemplo 125,90.');return;}
    const date=today();
    checked.forEach(item=>{
      const match=String(item.quantity||'1').match(/^([\d,.]+)\s*(.*)$/);
      const qty=match?Number(match[1].replace(',','.')):1;
      const unit=match?.[2]||item.unit||'un';
      this.state.pantry.push({
        id:uid(),name:item.name,category:item.category||'Outros',
        quantity:qty>0?qty:1,unit,minimum:0,expiry:'',location:'Despensa',
        brand:'',createdAt:new Date().toISOString()
      });
    });
    this.state.expenses.push({id:uid(),name:'Compra confirmada',amount,category:'Alimentação',date,items:checked.map(item=>item.name)});
    this.state.shopping=this.state.shopping.filter(item=>!item.done);
    if(this.save())this.toast(`Compra de ${money(amount)} confirmada e estoque atualizado.`);
  }
 addShoppingItem(){const name=this.$('shopName').value.trim();if(!name)return;const category=this.$('shopCategory').value,qty=this.$('shopQty').value.trim(),price=Number(this.$('shopPrice').value)||0;this.state.shopping.push({id:uid(),name,category,quantity:qty,unit:'',estimated:price,priority:this.$('shopPriority').value,done:false});if(!this.state.products.some(p=>p.name.toLowerCase()===name.toLowerCase()))this.state.products.push({id:uid(),name,category});this.$('shoppingForm').reset();this.save();this.toast('Item adicionado.');}
 renderPrice(){const records=this.state.priceRecords,stores=new Set(records.map(x=>x.store)),best=records.length?Math.min(...records.map(x=>Number(x.price)||Infinity)):0;this.$('priceMetrics').innerHTML=[['Registros',records.length],['Mercados',stores.size],['Menor preço registrado',best?money(best):'—']].map(x=>`<article class="metric-card"><div class="metric-top"><span>${x[0]}</span></div><strong>${x[1]}</strong></article>`).join('');this.renderPriceHistory();this.renderPriceComparison();}
 async previewPricePhoto(e){const file=e.target.files?.[0];if(!file){this.pricePhoto='';return;}try{this.pricePhoto=await PhotoService.compress(file);this.$('pricePreview').src=this.pricePhoto;this.$('pricePreview').hidden=false;}catch(err){this.toast('Não foi possível processar a imagem.');}}
  addPrice(){
    const product=this.$('priceProduct').value.trim();
    const store=this.$('priceStore').value.trim();
    const price=Number(this.$('priceAmount').value);
    const packQty=Number(this.$('pricePackQty').value)||1;
    const unit=this.$('priceUnit').value;
    const date=this.$('priceDate').value||today();
    if(!product||!store){this.toast('Informe produto e mercado.');return;}
    if(!(price>0)){this.toast('Informe um preço maior que zero.');return;}
    const record={id:uid(),product,store,price,packQty,unit,date,photo:this.pricePhoto,note:''};
    this.state.priceRecords.push(record);
    if(!this.state.products.some(item=>item.name.toLowerCase()===product.toLowerCase())){
      this.state.products.push({id:uid(),name:product,category:'Outros',unit,weeklyUse:0});
    }
    this.$('priceForm').reset();
    this.$('priceDate').value=today();
    this.$('pricePreview').hidden=true;
    this.pricePhoto='';
    if(this.save())this.toast('Preço registrado.');
  }
 renderPriceHistory(){const q=(this.$('priceSearch').value||'').toLowerCase(),rows=this.state.priceRecords.filter(r=>r.product.toLowerCase().includes(q)||r.store.toLowerCase().includes(q)).slice().sort((a,b)=>b.date.localeCompare(a.date));this.$('priceHistory').innerHTML=rows.length?`<table><thead><tr><th>Produto</th><th>Mercado</th><th>Preço</th><th>Preço / unidade</th><th>Data</th><th>Foto</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${escapeHTML(r.product)}</td><td>${escapeHTML(r.store)}</td><td>${money(r.price)}</td><td>${money(this.prices.unitPrice(r))}/${escapeHTML(this.prices.canonicalUnit(r.unit))}</td><td>${dateBR(r.date)}</td><td>${r.photo?`<button class="text-btn" data-price-image="${r.id}">Ver imagem</button>`:'—'}</td></tr>`).join('')}</tbody></table>`:'<div class="empty-state">Nenhum preço registrado.</div>';this.$('priceHistory').querySelectorAll('[data-price-image]').forEach(b=>b.addEventListener('click',()=>{const r=this.state.priceRecords.find(x=>x.id===b.dataset.priceImage);if(r)this.openImage(r.photo,`${r.product} · ${r.store} · ${money(r.price)} · ${dateBR(r.date)}`);}));}
 renderPriceComparison(){const products=[...new Set(this.state.priceRecords.map(r=>r.product))];this.$('priceComparison').innerHTML=products.length?products.slice(0,10).map(p=>{const rows=this.prices.compare(p);return `<div class="compare-product"><b>${escapeHTML(p)}</b>${rows.map((r,i)=>`<div class="compare-row"><span>${escapeHTML(r.store)}</span><span>${money(r.price)} (${Number(r.packQty)||1} ${escapeHTML(r.unit||'un')})</span><b class="${i===0?'best-price':''}">${money(this.prices.unitPrice(r))}/${escapeHTML(this.prices.canonicalUnit(r.unit))}</b></div>`).join('')}</div>`}).join(''):'<div class="empty-state">Registre o mesmo produto em diferentes mercados para comparar o custo unitário.</div>';}
 renderBudget(){const b=this.budget.status();this.$('monthlyLimit').value=this.state.settings.monthlyLimit||'';this.$('budgetThreshold').value=this.state.settings.threshold||80;this.$('budgetDetails').innerHTML=this.budgetHTML();this.$('monthLabel').textContent=new Date().toLocaleDateString('pt-BR',{month:'long',year:'numeric'});const month=today().slice(0,7),rows=this.state.expenses.filter(x=>(x.date||'').slice(0,7)===month).sort((a,b)=>b.date.localeCompare(a.date));this.$('expenseList').innerHTML=rows.length?rows.map(x=>`<div class="expense-row"><span><b>${escapeHTML(x.name)}</b><small>${escapeHTML(x.category)} · ${dateBR(x.date)}</small></span><strong>${money(x.amount)}</strong><button class="more-btn" data-del-expense="${x.id}">×</button></div>`).join(''):'<div class="empty-state">Nenhuma despesa lançada neste mês.</div>';this.$('expenseList').querySelectorAll('[data-del-expense]').forEach(btn=>btn.addEventListener('click',()=>{if(this.confirm('Excluir esta despesa?')){this.state.expenses=this.state.expenses.filter(x=>x.id!==btn.dataset.delExpense);this.save();}}));}
  addExpense(){
    const name=this.$('expenseName').value.trim();
    const amount=Number(this.$('expenseAmount').value);
    if(!name){this.toast('Informe o nome da despesa.');return;}
    if(!(amount>0)){this.toast('Informe um valor maior que zero.');return;}
    this.state.expenses.push({id:uid(),name,amount,category:this.$('expenseCategory').value,date:this.$('expenseDate').value||today()});
    this.$('expenseForm').reset();
    this.$('expenseDate').value=today();
    if(this.save())this.toast('Despesa registrada.');
  }
 renderMeals(){const rows=this.state.meals.slice().sort((a,b)=>a.date.localeCompare(b.date));this.$('mealList').innerHTML=rows.length?rows.map(m=>`<div class="meal-row"><div><span class="category-tag">${escapeHTML(m.type)}</span><b>${escapeHTML(m.name)}</b><small>${dateBR(m.date)} · ${escapeHTML(m.ingredients||'Sem ingredientes listados')}</small>${m.notes?`<small>${escapeHTML(m.notes)}</small>`:''}</div><button class="more-btn" data-del-meal="${m.id}">×</button></div>`).join(''):'<div class="empty-state">Nenhuma refeição planejada.</div>';this.$('mealList').querySelectorAll('[data-del-meal]').forEach(b=>b.addEventListener('click',()=>{this.state.meals=this.state.meals.filter(x=>x.id!==b.dataset.delMeal);this.save();}));const names=this.state.pantry.map(x=>x.name.toLowerCase());const candidates=this.state.pantry.filter(x=>x.quantity>0).slice(0,8).map(x=>x.name);this.$('pantryMealIdeas').innerHTML=candidates.length?`<p class="muted">Ingredientes disponíveis que podem orientar o cardápio:</p><div class="ingredient-chips">${candidates.map(x=>`<span>${escapeHTML(x)}</span>`).join('')}</div><p class="muted tiny">Confira as condições de conservação e a segurança dos alimentos antes do preparo.</p>`:'<div class="empty-state">Cadastre itens na despensa para receber uma lista de ingredientes disponíveis.</div>';}
  addMeal(){
    const name=this.$('mealName').value.trim();
    if(!name){this.toast('Informe o nome da refeição.');return;}
    this.state.meals.push({
      id:uid(),name,date:this.$('mealDate').value||today(),
      type:this.$('mealType').value,ingredients:this.$('mealIngredients').value.trim(),
      notes:this.$('mealNotes').value.trim()
    });
    this.$('mealForm').reset();
    this.$('mealDate').value=today();
    if(this.save())this.toast('Refeição planejada.');
  }
 renderGallery(){const q=(this.$('gallerySearch').value||'').toLowerCase(),sort=this.$('gallerySort').value,photos=this.state.priceRecords.filter(x=>x.photo?.startsWith('data:image/')).filter(x=>x.product.toLowerCase().includes(q)||x.store.toLowerCase().includes(q));photos.sort((a,b)=>sort==='old'?a.date.localeCompare(b.date):sort==='price'?a.price-b.price:b.date.localeCompare(a.date));this.$('galleryCount').textContent=`${photos.length} imagens`;const groups=[...new Set(photos.map(x=>x.product))];this.$('galleryGroups').innerHTML=groups.length?groups.map(name=>`<section class="gallery-group"><div class="gallery-group-head"><h3>${escapeHTML(name)}</h3><span>${photos.filter(x=>x.product===name).length} fotos</span></div><div class="gallery-grid">${photos.filter(x=>x.product===name).map(r=>`<button class="gallery-card" data-image="${r.id}"><img src="${r.photo}" alt="Comprovante de ${escapeHTML(r.product)}" loading="lazy"><span><b>${escapeHTML(r.store)}</b><small>${dateBR(r.date)} · ${money(r.price)}</small></span></button>`).join('')}</div></section>`).join(''):'<div class="empty-state">Nenhuma foto corresponde à busca. As imagens registradas junto aos preços aparecerão aqui, agrupadas por produto.</div>';this.$('galleryGroups').querySelectorAll('[data-image]').forEach(b=>b.addEventListener('click',()=>{const r=this.state.priceRecords.find(x=>x.id===b.dataset.image);this.openImage(r.photo,`${r.product} · ${r.store} · ${money(r.price)} · ${dateBR(r.date)}`);}));}
  openImage(src,meta){
    const dialog=this.$('imageDialog'),image=this.$('largeImage'),details=this.$('largeImageMeta');
    if(!dialog||!image||!details){this.toast('A visualização de imagens não está disponível nesta página.');return;}
    image.src=src;
    details.textContent=meta||'';
    if(typeof dialog.showModal==='function')dialog.showModal();
    else dialog.setAttribute('open','');
  }
 renderReports(){const b=this.budget.status(),photos=this.state.priceRecords.filter(x=>x.photo).length,waste=this.state.waste.length;this.$('reportMetrics').innerHTML=[['Gasto no mês',money(b.spent)],['Preços pesquisados',this.state.priceRecords.length],['Comprovantes',photos],['Perdas anotadas',waste]].map(x=>`<article class="metric-card"><div class="metric-top"><span>${x[0]}</span></div><strong>${x[1]}</strong></article>`).join('');this.$('wasteReport').innerHTML=waste?this.state.waste.map(w=>`<div class="mini-row"><span>${escapeHTML(w.product||w.name||'Produto')} · ${escapeHTML(w.reason||'Motivo não informado')}</span><b>${escapeHTML(w.qty||'')}</b></div>`).join(''):'<div class="empty-state">Nenhuma perda registrada.</div>';const products=[...new Set(this.state.priceRecords.map(x=>x.product))];this.$('savingsReport').innerHTML=products.length?products.map(p=>{const rows=this.prices.compare(p);if(rows.length<2)return '';const chronological=this.state.priceRecords.filter(x=>x.product===p).sort((a,b)=>a.date.localeCompare(b.date));const first=chronological[0],last=chronological.at(-1);const diff=this.prices.unitPrice(last)-this.prices.unitPrice(first);return `<div class="mini-row"><span>${escapeHTML(p)}</span><b>${diff>=0?'+':''}${money(diff)} por ${escapeHTML(this.prices.canonicalUnit(last.unit))}</b></div>`;}).join('')||'<div class="empty-state">Ainda não há produtos com comparação entre mercados.</div>':'<div class="empty-state">Registre preços em mais de um mercado para gerar comparações.</div>';this.$('purchaseReport').innerHTML=this.state.expenses.length?this.state.expenses.slice().sort((a,b)=>b.date.localeCompare(a.date)).slice(0,20).map(x=>`<div class="expense-row"><span><b>${escapeHTML(x.name)}</b><small>${escapeHTML(x.category)} · ${dateBR(x.date)}</small></span><strong>${money(x.amount)}</strong></div>`).join(''):'<div class="empty-state">Sem despesas registradas.</div>';}
 registerWaste(){const product=prompt('Qual produto foi perdido?');if(!product)return;const qty=prompt('Quantidade perdida (texto livre, ex.: 200 g ou 1 unidade):');if(!qty)return;const reason=prompt('Motivo da perda: venceu, estragou, excesso, preparo ou outro?')||'Não informado';const parsed=String(qty).trim().match(/^([\d,.]+)\s*(.*)$/);const amount=parsed?Number(parsed[1].replace(',','.')):0;const enteredUnit=(parsed?.[2]||'').trim().toLowerCase();let remaining=amount;if(amount>0){this.state.pantry.filter(x=>x.name.toLowerCase()===product.toLowerCase()).sort((a,b)=>(a.expiry||'9999').localeCompare(b.expiry||'9999')).forEach(lot=>{if(remaining<=0)return;const lotUnit=String(lot.unit||'un').toLowerCase();let factor=1;if(enteredUnit&&enteredUnit!==lotUnit){if(['g','grama','gramas'].includes(enteredUnit)&&lotUnit==='kg')factor=.001;else if(enteredUnit==='kg'&&['g','grama','gramas'].includes(lotUnit))factor=1000;else if(enteredUnit==='ml'&&['l','litro','litros'].includes(lotUnit))factor=.001;else if(['l','litro','litros'].includes(enteredUnit)&&lotUnit==='ml')factor=1000;else return;}const converted=remaining*factor,take=Math.min(Number(lot.quantity)||0,converted);lot.quantity-=take;remaining-=take/factor;});}this.state.waste.push({id:uid(),product,qty,reason,date:today()});this.save();this.toast(amount>0&&remaining>0?'Perda registrada. Parte da quantidade não estava no estoque.':'Perda registrada.');}
  exportCSV(){
    const rows=[
      ['Produto','Mercado','Preço','Quantidade embalagem','Unidade','Preço unitário','Unidade normalizada','Data'],
      ...this.state.priceRecords.map(record=>[
        record.product,record.store,record.price,record.packQty,record.unit,
        this.prices.unitPrice(record),this.prices.canonicalUnit(record.unit),record.date
      ])
    ];
    const csv=rows.map(row=>row.map(value=>'"'+String(value??'').replaceAll('"','""')+'"').join(';')).join('\n');
    const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'});
    const url=URL.createObjectURL(blob);
    const anchor=document.createElement('a');
    anchor.href=url;
    anchor.download='eco-health-precos.csv';
    anchor.hidden=true;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1500);
    this.toast('Arquivo CSV preparado para download.');
  }
 renderLibrary(){const q=(this.$('featureSearch').value||'').toLowerCase();const groups=[...new Set(FEATURES.map(x=>x[0]))];this.$('featureLibrary').innerHTML=groups.map(g=>{const rows=FEATURES.filter(x=>x[0]===g&&(`${x[1]} ${x[2]}`.toLowerCase().includes(q)));return rows.length?`<section class="feature-group"><div class="feature-group-head"><h3>${escapeHTML(g)}</h3><span>${rows.length} recursos</span></div><div class="feature-items">${rows.map(x=>`<button class="feature-item" data-feature-go="${x[3]}"><span class="feature-check">✓</span><span><b>${escapeHTML(x[1])}</b><small>${escapeHTML(x[2])}</small></span><i>→</i></button>`).join('')}</div></section>`:'';}).join('')||'<div class="empty-state">Nenhum recurso encontrado.</div>';this.$('featureLibrary').querySelectorAll('[data-feature-go]').forEach(b=>b.addEventListener('click',()=>this.go(b.dataset.featureGo)));}
 renderSettings(){const bytes=new Blob([JSON.stringify(this.state)]).size;this.$('dataHealth').innerHTML=`<div class="health-grid"><div><small>Registros de preço</small><b>${this.state.priceRecords.length}</b></div><div><small>Lotes de estoque</small><b>${this.state.pantry.length}</b></div><div><small>Despesas</small><b>${this.state.expenses.length}</b></div><div><small>Tamanho aproximado</small><b>${(bytes/1024).toFixed(1)} KB</b></div></div><p class="muted tiny">O navegador pode impor limites de armazenamento. Fotos são comprimidas, mas backups externos continuam recomendados.</p>`;}
 async importBackup(e){const f=e.target.files?.[0];if(!f)return;try{const d=JSON.parse(await f.text());if(!d||(!Array.isArray(d.priceRecords)&&!Array.isArray(d.records)))throw new Error('Estrutura incompatível');if(!confirm('A importação substituirá os dados atuais. Deseja continuar?'))return;this.state=d.version===3?this.store.normalize(d):this.store.migrate(d);this.save();this.toast('Backup restaurado.');this.$('backupFeedback').textContent='Backup importado com sucesso.';}catch(err){this.$('backupFeedback').textContent='Não foi possível importar: arquivo inválido ou incompatível.';}e.target.value='';}
 reset(){if(!confirm('Isso apagará todos os dados armazenados neste navegador. Exporte um backup antes. Continuar?'))return;localStorage.removeItem(this.store.key);localStorage.removeItem(this.store.legacyKey);this.state=this.store.defaults();this.save();this.toast('Dados locais apagados.');}
}

