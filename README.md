# ECO & HEALTH 3.2

Plataforma offline-first para planejamento de compras, despensa, preços, orçamento, alimentação e relatórios.

## Estrutura

- 11 páginas HTML independentes, uma por módulo.
- `css/styles.css` — identidade visual compartilhada.
- `js/boot.js` — inicializador com captura de falhas de importação.
- `js/app.js` — controlador das interações.
- `js/modules/store.js` — persistência local, normalização e migração.
- `js/modules/services.js` — serviços de orçamento, estoque, preços, fotos e datas.
- `sw.js` — atualização de cache e suporte offline.

## Páginas

`index.html`, `planejamento.html`, `despensa.html`, `compras.html`, `precos.html`, `orcamento.html`, `alimentacao.html`, `galeria.html`, `relatorios.html`, `recursos.html`, `configuracoes.html`.

## Atualização no GitHub Pages

1. Extraia o ZIP.
2. Envie **todo o conteúdo** para a raiz do repositório, substituindo os arquivos existentes.
3. Faça o commit.
4. Aguarde a execução do GitHub Pages.
5. Abra o site com `Ctrl + Shift + R`.

Não envie a pasta `eco-health` como subpasta dentro do repositório. `index.html` deve continuar na raiz.

## Dados e privacidade

Os dados permanecem no `localStorage` do mesmo domínio e usam a chave `eco_health_v3`. A atualização não exige apagar os dados. Exporte um backup JSON em Configurações antes de mudanças importantes.

## O que foi corrigido nesta versão

- Erro de sintaxe em `renderBudget()` que impedia o carregamento de todo o módulo compartilhado.
- Inicialização isolada em `boot.js`, com captura de falhas de importação e execução.
- Verificação dos elementos obrigatórios de cada página antes de iniciar os recursos.
- Mensagens visíveis para erros que antes poderiam deixar a interface sem resposta.
- Cache do Service Worker versionado e com atualização de scripts, estilos e páginas antes de recorrer à cópia offline.
- Navegação contextual com links diretos.
- Modal de visualização de comprovantes disponível também em Inteligência de preços.
- Formulário da despensa com envio por botão e tecla Enter.
- Registro do estoque mínimo no lote.
- Planejamento com explicação quando ainda não há consumo semanal configurado.
- Prevenção de duplicação de itens ao transferir sugestões para a lista.
- Tratamento de valores monetários em formato brasileiro na confirmação de compra.
- Normalização defensiva dos dados já armazenados.

## Limitações conhecidas

- Não existe sincronização em nuvem entre dispositivos.
- Não há leitura automática de preços de supermercados.
- A captura de fotos depende das permissões e capacidades do navegador.
- A operação offline funciona depois que a página e seus recursos foram carregados pelo menos uma vez.
