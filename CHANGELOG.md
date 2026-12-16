# Histórico de atualização

## 3.2.0

### Correção crítica
- Fechado o `forEach()` ausente em `renderBudget()`. O erro de sintaxe impedia o navegador de carregar `app.js` como módulo e, consequentemente, deixava sem execução os botões de todas as páginas.

### Inicialização e diagnóstico
- Criado `js/boot.js` com importação dinâmica e tratamento de falhas.
- Exibição de erro no próprio site quando um módulo não carrega ou uma operação falha.
- Verificação dos elementos HTML obrigatórios por página antes de inicializar o controlador.
- Tratamento seguro das operações associadas aos principais controles.

### Operações
- Corrigido o envio do formulário de lote da despensa, incluindo a tecla Enter.
- Campo de estoque mínimo passa a ser gravado no lote.
- Planejamento informa quando é necessário cadastrar estoque e consumo semanal.
- Transferência para a lista evita duplicar itens pendentes.
- Confirmação de compra aceita valores no padrão brasileiro.
- Modal de comprovantes também disponível na página de preços.
- Download de backup e CSV com revogação postergada da URL temporária.
- Exportação CSV passa a usar o preço unitário normalizado.

### Cache e compatibilidade
- Cache do Service Worker atualizado para a versão 3.2.
- Scripts, módulos e estilos recebem identificadores de versão para evitar arquivos antigos.
- Service Worker consulta a versão publicada antes de usar o cache offline.
- Persistência continua usando `eco_health_v3`; não requer apagar dados.

### Verificação
- 11 documentos HTML independentes.
- 100 recursos na biblioteca.
- Links e elementos obrigatórios verificados.
- Sintaxe dos quatro módulos verificada em modo ES Module.
- Testes de persistência, normalização, estoque, orçamento e preço unitário aprovados.
