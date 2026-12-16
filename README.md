# ECO & HEALTH 3.0

Plataforma pessoal de gestão doméstica, compras, estoque, preços, orçamento e planejamento alimentar. Recriada com arquitetura modular, interface responsiva e estratégia offline-first.

## O que mudou

- Nova arquitetura organizada em módulos e serviços orientados a objetos.
- Navegação por áreas de trabalho, em vez de uma sequência de formulários.
- Painel com alertas de validade, reposição e orçamento.
- Despensa por lote, categoria, local e validade.
- Planejamento de reposição com consumo semanal configurável e horizontes de 7, 14 ou 30 dias.
- Lista de compras com categorias, prioridade, preço estimado e confirmação da compra.
- Ao confirmar a compra, o total efetivamente pago é lançado como despesa e os itens marcados são adicionados ao estoque.
- Histórico de preços com comparação por custo unitário, convertendo g/kg e ml/L para uma unidade-base comum.
- Registro fotográfico comprimido e galeria agrupada por produto.
- Planejamento de refeições e consulta dos ingredientes cadastrados.
- Orçamento mensal com indicador de situação e despesas categorizadas.
- Relatórios, exportação CSV e backup completo JSON.
- Biblioteca com 100 recursos distribuídos em 10 áreas.
- Migração automática, no primeiro acesso, dos dados compatíveis da versão `preco_a_preco_v2`.
- PWA com cache de aplicação para uso offline após o primeiro carregamento.

## As 100 funcionalidades

A Central de recursos apresenta exatamente 100 capacidades e atalhos, organizados em dez áreas: Planejamento, Despensa, Compras, Preços, Orçamento, Alimentação, Galeria e evidências, Relatórios, Casa e organização, Privacidade e continuidade. Os cartões encaminham para os módulos em que essas tarefas são realizadas.

Algumas capacidades são controles diretos (por exemplo, registrar lote, despesa, refeição, preço ou comprovante); outras são práticas de organização apoiadas pelos mesmos dados e fluxos (por exemplo, dia de sobras, compras adiáveis e notas culinárias). O catálogo não significa que exista uma integração externa para cada item.

## Arquitetura

```text
index.html
css/styles.css
js/app.js
js/modules/store.js
js/modules/services.js
manifest.webmanifest
sw.js
README.md
.gitignore
```

- `LocalStore`: persistência, normalização, backup e migração.
- `BudgetService`: cálculo do orçamento e do gasto mensal.
- `PantryService`: consulta de estoque e vencimentos.
- `PriceService`: comparação de preços unitários.
- `PhotoService`: compressão das imagens antes do armazenamento.
- `EcoHealthApp`: controlador da interface e dos fluxos de trabalho.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie o conteúdo desta pasta para a raiz do repositório.
3. Em **Settings → Pages**, escolha **Deploy from a branch**.
4. Selecione a branch `main` e a pasta `/ (root)`.
5. Aguarde a publicação e abra o endereço informado pelo GitHub.

O projeto não requer etapa de build nem dependências npm.

## Dados, privacidade e limitações

- Os dados ficam no `localStorage` do navegador/dispositivo. Não há servidor, conta ou sincronização entre aparelhos.
- O aplicativo não consulta preços ou promoções de supermercados em tempo real. Os registros são inseridos manualmente.
- Não há leitura automática de código de barras, OCR de etiquetas, integração bancária ou recomendação nutricional clínica.
- O cache offline é ativado depois de abrir o site publicado com conexão.
- Faça backup JSON regularmente. Fotos ocupam espaço; mesmo comprimidas, podem atingir os limites de armazenamento do navegador.
- A migração automática só ocorre quando a versão nova encontra os dados legados no mesmo domínio/origem. Se os dados antigos estavam em `file://` ou em outra origem, exporte o backup antigo e importe-o na nova instalação. O formato antigo é aceito pelo importador.
- A migração foi implementada para os campos conhecidos da versão anterior. Confira os totais após importar um backup importante.

## Pesquisa de referência

Ao comparar embalagens, informe quantidade e unidade corretas; o comparador normaliza g para kg e ml para L. O desenho dos fluxos considera recomendações públicas sobre inventário antes da compra, planejamento de refeições, armazenamento, uso prioritário dos alimentos com vencimento próximo e prevenção do desperdício:

- US EPA, [Preventing Wasted Food At Home](https://www.epa.gov/recycle/preventing-wasted-food-home).
- FDA, [How to Cut Food Waste and Maintain Food Safety](https://www.fda.gov/food/consumers/how-cut-food-waste-and-maintain-food-safety).
- FAO, [How to reduce your food waste](https://www.fao.org/platform-food-loss-waste/food-waste/food-waste-reduction/how-to-reduce-your-food-waste/en).
- NIST SP 1181 (2025), [Unit Pricing Guide](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1181e2025.pdf).
- LSE, [Less is more: Preventing Household Food Waste](https://www.lse.ac.uk/asset-library/information/less-is-more-preventing-household-food-waste.pdf).

Essas referências fundamentam os conceitos de produto. Elas não significam que a plataforma tenha integração com as organizações citadas.
