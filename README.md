# ECO & HEALTH 3.1

Aplicação de gestão doméstica offline-first com **11 páginas HTML independentes**.

## Estrutura

- `index.html` — Visão geral
- `planejamento.html` — Planejamento
- `despensa.html` — Minha despensa
- `compras.html` — Lista de compras
- `precos.html` — Inteligência de preços
- `orcamento.html` — Orçamento
- `alimentacao.html` — Alimentação
- `galeria.html` — Galeria de comprovantes
- `relatorios.html` — Relatórios
- `recursos.html` — Central de recursos
- `configuracoes.html` — Configurações
- `css/styles.css` — estilos compartilhados
- `js/app.js` — controlador compartilhado, inicializa apenas a página atual
- `js/modules/` — persistência e serviços de domínio
- `sw.js` — cache offline das onze páginas

## Publicar no GitHub Pages

Envie **todo o conteúdo desta pasta** para a raiz do repositório. O arquivo `index.html` deve ficar na raiz. Em Settings → Pages, escolha Deploy from a branch, `main`, `/ (root)`.

## Dados

Os dados ficam no `localStorage` do navegador e são compartilhados pelas onze páginas no mesmo domínio. Exporte um backup JSON em Configurações antes de atualizar ou trocar de domínio.

## Observação

A navegação entre módulos agora usa links HTML reais para documentos separados, sem depender de uma troca de seções por JavaScript.
