# Pirata Print — Sistema de gestão gráfica

Navegando em um mundo de cores. Versão experimental para uso pessoal, baseada no Sistema AQV convertido. HTML, CSS, JavaScript e IndexedDB. Não requer PHP, MySQL, Node.js, serviços externos ou compilação.

## Publicação e atualização

1. **Se já utiliza a versão AQV, exporte um backup JSON antes de substituir os arquivos.**
2. Descompacte o ZIP. Envie todo o conteúdo extraído à raiz do repositório (incluindo `index.html`, `app.js`, `premium.js`, `boot.js`, `schema.js`, `db.js`, `style.css`, `assets/`, `licenses/` e `.nojekyll`). Substitua os arquivos antigos. Não publique o ZIP nem arquivos de backup ou SQL.
3. Settings → Pages → Deploy from a branch → main → / (root) → Save. Acesse o endereço HTTPS informado pelo GitHub.
4. No primeiro acesso, crie um administrador local com nome, e-mail, usuário e senha de teste (mínimo de 5 caracteres). Se já havia dados no mesmo navegador e no mesmo endereço/caminho, o banco é mantido, com os novos campos e tabelas adicionados. Em outro endereço ou navegador, importe seu backup.

## Módulos

- Marca própria: pirata geométrico CMYK em SVG transparente, versões horizontal, quadrada e ícone. Menu preto com ícones por categoria, tema claro/escuro e login dividido com ilustração vetorial.
- Dashboard: receitas recebidas, despesas pagas, saldos pendentes, saldo de caixa, margem bruta estimada, pedidos, OS, atrasos, sete gráficos/rankings, filtros e atalhos. Gráficos mensais/anuais e comparação atual/anterior têm período próprio indicado. Sem dados fictícios embutidos.
- Pedidos e OS: tabela, cards, Kanban, calendário; prioridade, prazo, observações, anexos locais (arte e comprovante, 5 MB por arquivo), histórico, duplicação, status e atraso calculado. Atraso não é um status manual. Orçamentos de produtos e de serviços, validade, conversão em venda, descontos adicionais em R$ ou %, condições de pagamento e texto para WhatsApp. Documentos podem ser impressos ou salvos como PDF pelo navegador.
- Catálogos: clientes PF/PJ, aniversário, contato e histórico de compras e pagamentos, fornecedores, produtos, serviços, dimensões, papel, gramatura, acabamento, unidade de cobrança e margem estimada. Para produtos por m², informe a quantidade como área total; as calculadoras auxiliam no dimensionamento.
- Calculadoras: margem de lucro, aproveitamento em grade regular, número de folhas/impressões, banners, adesivos, cartões e desconto por quantidade. Não incluem automaticamente sangria, margens de máquina, desperdício real, impostos ou custos não informados.
- Estoque: materiais, custo unitário, mínimo, entradas, saídas, consumo manual associado a pedido e aviso de estoque baixo. Não há baixa automática pela venda nem custo médio ponderado.
- Financeiro: entradas, pagamentos parciais vinculados a venda, saldo por pedido/OS, contas avulsas a receber, contas a pagar (Despesas), categorias e natureza das despesas, parcelas com abatimento em ordem de vencimento, metas, fluxo de caixa, recibos, relatórios e CSV. Não é contabilidade fiscal. Exclua um pagamento errado antes de registrá-lo novamente. Para alterar o saldo de venda parcelada, remova o plano e recrie-o.
- Agenda: calendário de entregas, tarefas, aniversários, avisos internos de atrasos e pagamentos pendentes. Sem notificações push ou e-mail; lembrete de backup ao abrir o painel se o último download registrado foi há pelo menos sete dias.
- Administração: usuários/perfis locais, dados da empresa, backup JSON, restauração, importação SQL legada e catálogos originais.

## Regras financeiras

O banco legado armazena o saldo inicial em `pedido_valor_total`/`ordem_servico_valor_total`, após a entrada. Valor bruto da venda = saldo inicial + entrada. Recebido = entrada + pagamentos vinculados. Saldo atual = total − recebido. Orçamentos e cancelamentos ficam fora dos cálculos de vendas. Receita de caixa usa data da entrada (emissão), pagamentos vinculados e recebimentos avulsos pagos. Despesas pagas usam data de pagamento. O saldo financeiro é receita menos despesas pagas no intervalo, não saldo bancário. Margem bruta estimada é venda menos custo cadastrado dos itens, não lucro líquido; custos históricos não são congelados e custos não cadastrados podem superestimar a margem. Contas avulsas do AQV não têm vínculo com vendas; confira duplicidades antes de interpretar totais importados. Parcelamento é uma previsão de recebimento, não gera receita automaticamente.

## Dados e privacidade

O GitHub hospeda somente código estático; os registros e anexos ficam no IndexedDB do navegador. Não sincroniza entre dispositivos. A limpeza do armazenamento, troca de origem/caminho ou navegação privada pode causar perda. Evite editar em várias abas ao mesmo tempo. Faça backups regulares e guarde-os em local seguro; incluem dados, anexos e hashes de senhas. O login é simulação local, não segurança de servidor. Não utilize senhas reais nem dados confidenciais. Qualquer pessoa com acesso ao navegador pode alterar os dados. Não use como sistema de produção.

Importação SQL: Administração → Backup e dados → Importar SQL → selecione `Util/Base de dados/controledevendas.sql` do pacote AQV original. Substitui os dados locais. A conta administrativa atual é preservada; credenciais antigas e tentativas de login são descartadas, usuários antigos são desativados. O formato de backup AQV v1 é mantido; as sete tabelas adicionais são inicializadas quando ausentes. Nenhum dado pessoal do SQL original foi incluído no ZIP.

## Verificações e testes após publicação

Sintaxe JS verificada com Node. Testes de lógica em ambiente simulado: desconto adicional, saldos e receitas, custo dos itens, atraso, estoque, precificação, validação do backup e geração de HTML das páginas. A navegação real em Chromium foi bloqueada por política do ambiente (URL HTTPS de teste e arquivo local); portanto, os fluxos interativos, aparência em tela, persistência real do IndexedDB, impressão, anexos e compatibilidade móvel ainda precisam ser testados no navegador de destino.

Roteiro: criar administrador → cadastrar cliente e produto → novo orçamento → aplicar desconto → converter em pedido → registrar pagamento parcial → conferir saldo e dashboard → gerar parcelas → cadastrar material e registrar entrada/consumo → abrir Kanban e calendário → recarregar e conferir dados → exportar backup → restaurar em navegador de teste. Confira também alternância de tema, relatório PDF e acesso móvel.

## Licenças de terceiros

Foram preservados os avisos de SB Admin 2 e Bootstrap (MIT) no CSS original e Font Awesome Free (licenças de ícones/fontes/código, ver `licenses/fontawesome.txt`). A logo nova é um desenho vetorial original para esta versão do sistema. Não há licença aberta adicionada ao código próprio.
