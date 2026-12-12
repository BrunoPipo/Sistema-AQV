# Sistema AQV — versão estática para GitHub Pages

Versão local de testes, reimplementada em HTML, CSS, JavaScript e IndexedDB a partir do sistema PHP/CodeIgniter e do dump `controledevendas.sql` fornecidos. Não requer PHP, MySQL, Node.js, instalação de dependências, chave de API ou serviços externos.

## Publicar

1. Extraia este ZIP. Envie **o conteúdo da pasta extraída**, incluindo `index.html`, `app.js`, `db.js`, `schema.js`, `style.css`, `assets/` e `.nojekyll`, à raiz do repositório GitHub. Não envie o ZIP como único arquivo nem o SQL original.
2. No repositório, abra **Settings → Pages**. Em Build and deployment, selecione **Deploy from a branch**, a branch `main` (ou a que contém os arquivos) e a pasta `/ (root)`. Salve.
3. Abra o endereço HTTPS apresentado pelo GitHub Pages, normalmente `https://SEU-USUARIO.github.io/SEU-REPOSITORIO/`.
4. No primeiro acesso, informe um nome, um e-mail de teste, um usuário e uma senha de teste de pelo menos cinco caracteres para criar o administrador local. Não há senha padrão nem credenciais originais embutidas.

## Dados e backups

- Cada navegador, perfil e caminho de publicação possui seu próprio banco IndexedDB. Os dados sobrevivem ao fechamento e à reabertura do navegador, desde que seu armazenamento não seja apagado. Não sincronizam entre dispositivos e podem ser removidos pelo navegador, por limpeza ou mudança de origem/caminho. Não utilize navegação privada para dados que queira preservar.
- **Administração → Backup e dados → Exportar backup JSON** salva uma cópia. Para importar em outro navegador, use a opção de restauração no primeiro acesso ou no menu de backup. Backups contêm registros privados e hashes de senha locais: mantenha-os fora do repositório.
- Para aproveitar os dados do ZIP original, extraia `Util/Base de dados/controledevendas.sql` no seu computador. Acesse **Administração → Backup e dados → Importar SQL** e selecione esse arquivo. A importação usa os INSERTs das 25 tabelas conhecidas e acontece no navegador; não envia dados ao GitHub. Substitui os dados locais; exporte um backup antes. O administrador local é preservado; demais usuários importados ficam inativos e recebem perfil de funcionário, devendo ter uma senha local atribuída e ser ativados no cadastro de usuários. Credenciais PHP, tentativas de login e logo apontado por caminho do servidor são descartados. Faça upload do logo em Configurações do sistema, se desejar.
- O pacote inicial inclui somente catálogos de referência (categorias, cores, coberturas, materiais, tamanhos, quantidades, formas de pagamento, status, serviço e perfis). Clientes, fornecedores, produtos vinculados, usuários, dados empresariais e credenciais originais não foram publicados.

## Módulos e adaptações

| Original | Versão estática |
|---|---|
| CodeIgniter, rotas PHP e sessões | SPA JavaScript, rotas por `#`, sessão local |
| MySQL: 25 tabelas | Estrutura de dados com os mesmos nomes de tabelas e chaves em IndexedDB |
| Login e perfis Ion Auth | Cadastro local, senha com PBKDF2, perfis simulados admin/funcionário, redefinição local |
| Dashboard | Indicadores, status de pedidos e OS, últimos pedidos |
| Clientes, fornecedores, categorias, produtos, serviços | Listagens, pesquisa, formulários, edição, exclusão condicionada e CSV; perfil do cliente com histórico |
| Pedidos e ordens de serviço | Itens vinculados, quantidade, valor unitário, desconto percentual, frete em pedidos, entrada, saldo, detalhes e impressão |
| Contas a receber de pedidos e serviços, despesas | Cadastro manual, edição, estado pendente/pago e data de pagamento, filtros e CSV |
| Métodos de pagamento, tamanhos, quantidades, materiais, cores, coberturas, status | Cadastros de referência |
| Relatórios PHP/Dompdf | Relatórios por período, totais, CSV e impressão do navegador (Salvar como PDF) |
| Configurações | Dados da empresa, upload de logo local e tema azul/preto |

A interface usa a base visual SB Admin 2 e ícones Font Awesome presentes no projeto original, mas foi reconstruída, não copiada tela a tela. Os cálculos de venda descontam os percentuais dos itens, somam o frete (pedido) e subtraem a entrada; o desconto agregado é calculado, evitando subtrair duas vezes. Contas financeiras são cadastradas manualmente, como módulos separados. Os relatórios foram simplificados: não reproduzem integralmente as regras contábeis e a apresentação do PDF original. Validações e regras específicas PHP foram adaptadas, não reproduzidas integralmente (ex.: máscaras, consulta CEP externa, CPF/CNPJ e validações fiscais, autocomplete e regras de estoque). Não há integração de e-mail, banco de dados remoto ou serviço de autenticação. O login é somente uma simulação para teste: qualquer pessoa com acesso ao navegador e ferramentas de desenvolvedor pode alterar o banco, e a redefinição local não verifica identidade. Não use em produção ou com dados sensíveis. Evite editar em várias abas ao mesmo tempo; não há sincronização de gravações concorrentes.

## Validação

- Verificação de sintaxe em Node.js: schema.js, db.js, app.js.
- Testes de lógica: 25 tabelas, interpretação do SQL original, proteção dos dados iniciais, remoção de credenciais antigas, conversão de valores monetários, descontos, frete, entrada, referências e geração/verificação de senha PBKDF2.
- A execução ponta a ponta no navegador não pôde ser concluída: o Chromium do ambiente de criação bloqueou navegação para localhost, HTTPS de teste e arquivo local. A implantação no GitHub não foi executada. Após publicar, teste: criação de administrador → cadastro de cliente → fornecedor → produto → pedido → recarregar página → verificar cadastro → exportar e restaurar backup.

## Créditos

Base visual original: Start Bootstrap — SB Admin 2 v4.1.1 (MIT); Bootstrap v4.5.0 (MIT); Font Awesome Free v5.13.1 (CC BY 4.0/SIL OFL 1.1/MIT). Os avisos originais estão nos arquivos CSS. A versão estática não contém o framework PHP, bibliotecas PHP, dumps do banco ou arquivos de configuração com credenciais.
