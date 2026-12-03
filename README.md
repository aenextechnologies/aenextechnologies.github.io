# Aenex Technologies — site institucional

Site institucional responsivo em HTML, CSS e JavaScript puro, pronto para publicação no GitHub Pages.

## Visualizar localmente
Abra `index.html` no navegador. Para desenvolvimento, recomenda-se usar a extensão Live Server do VS Code.

## Publicar no GitHub Pages
1. Envie todo o conteúdo desta pasta para a raiz do repositório `aenextechnologies.github.io`.
2. No GitHub, abra **Settings → Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**, branch `main` e pasta `/ (root)`.
4. Aguarde a publicação em `https://aenextechnologies.github.io/`.

## Configurar contato
Edite `script.js` e informe o e-mail comercial na constante `AENEX_CONTACT_EMAIL`. Até essa configuração, o formulário não envia dados: ele apenas exibe uma orientação.

## Próxima etapa: painel administrativo real
O GitHub Pages hospeda arquivos estáticos. Um painel com login seguro, banco de dados, gestão de clientes e edição de conteúdo exige backend e autenticação (por exemplo, API + banco de dados). Não coloque senhas ou chaves secretas neste repositório público.
