// Inicialização controlada do ECO & HEALTH 3.2.
const ERROR_ID='appError';

function showError(title,error){
  const box=document.getElementById(ERROR_ID);
  const detail=String(error?.message||error||'Erro desconhecido');
  console.error(`[ECO & HEALTH] ${title}:`,error);
  if(!box)return;
  box.hidden=false;
  const heading=document.createElement('strong');
  heading.textContent=title;
  const message=document.createElement('div');
  message.textContent=detail;
  const hint=document.createElement('small');
  hint.textContent='Atualize os arquivos do projeto e recarregue com Ctrl + Shift + R. Os dados locais não precisam ser apagados.';
  box.replaceChildren(heading,message,hint);
}

window.addEventListener('error',event=>{
  if(event.error||event.message)showError('Falha durante a execução',event.error||event.message);
});
window.addEventListener('unhandledrejection',event=>{
  showError('Falha em uma operação',event.reason);
});

async function start(){
  if(window.__ecoHealthStarted)return;
  window.__ecoHealthStarted=true;
  try{
    const module=await import('./app.js?v=3.2.0');
    const app=new module.EcoHealthApp();
    window.ecoHealthApp=app;
    document.documentElement.dataset.ecoHealthReady='true';
    console.info(`[ECO & HEALTH] ${app.page} inicializada.`);
  }catch(error){
    window.__ecoHealthStarted=false;
    showError('O aplicativo não conseguiu iniciar',error);
  }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
else start();
