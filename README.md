# B2B Enterprise E-Commerce Platform

Front-end de um e-commerce **B2B** de equipamentos de TI: catálogo, regras de preço de atacado, frete com recomendação logística, pedido rápido por SKU, comparador técnico e cotação imprimível.

O catálogo e o login usam uma API própria: [Ecommerce-B2B-API](https://github.com/P-adua/Ecommerce-B2B-API) (Node + Express + Prisma + SQL Server).

> Status: em desenvolvimento. Catálogo e autenticação já usam a API. O checkout e o histórico de pedidos ainda são salvos apenas no navegador (próxima etapa do roadmap).

## Stack

- React + TypeScript, com Vite
- Tailwind CSS (tema escuro e tema claro)
- TanStack React Query (dados vindos da API: cache, carregamento e erro)
- Zustand (estado da interface: carrinho, tema, comparador, sessão)

## Funcionalidades

- **Catálogo** vindo da API, com busca por texto e filtro por categoria
- **Login** com e-mail e senha (JWT), com a sessão mantida ao recarregar a página
- **Favoritos** (exige login)
- **Preço de atacado:** desconto progressivo por volume no carrinho (5+ unidades = 5%, 10+ = 10%, 20+ = 15%)
- **Checkout com logística:**
  - recomendação de modalidade de frete conforme o volume e as categorias do pedido;
  - frete unificado ou partilhado (uma modalidade por item);
  - desconto no frete conforme a quantidade de itens com 5+ unidades (1 item = 15%, 2 = 30%, 3 ou mais = 50%)
- **Pedido rápido por SKU:** adiciona vários itens ao carrinho, digitando os códigos ou colando uma lista (`SKU, quantidade`)
- **Comparador técnico** de produtos lado a lado
- **Cotação em PDF:** abre uma versão imprimível da cotação, que pode ser salva como PDF pelo navegador
- **Histórico de pedidos** com "comprar novamente" e **perfil da empresa** (por enquanto salvos no navegador)
- **Tema escuro e tema claro**

## Como executar

1. Suba a API seguindo o README do [Ecommerce-B2B-API](https://github.com/P-adua/Ecommerce-B2B-API).
2. Clone este repositório e instale as dependências:
   ```bash
   npm install
   ```
3. Crie o arquivo de variáveis de ambiente:
   ```bash
   copy .env.example .env
   ```
   (no Linux/Mac: `cp .env.example .env`). O padrão aponta para `http://localhost:3333`.
4. Inicie o front:
   ```bash
   npm run dev
   ```
   O endereço aparece no terminal.

### Contas de teste (apenas para desenvolvimento)

Na tela de login, o botão "Preencher com Conta de Teste" preenche a conta de comprador. As contas criadas pelo seed da API são:

| Perfil        | E-mail                    | Senha         |
|---------------|---------------------------|---------------|
| Comprador     | `compras@techcorp.com.br` | `Demo@12345`  |
| Administrador | `admin@loja.com.br`       | `Admin@12345` |

## Decisões técnicas

- **React Query para dados do servidor, Zustand para estado da interface.** Os dois resolvem problemas diferentes: o primeiro cuida de cache, carregamento e erro de dados que vêm da API, o segundo guarda o que só existe no navegador.
- **Camada de serviço com mapper:** a API devolve o produto no formato do banco (preço em centavos, specs em campos separados) e o `services/products.ts` converte para o formato que os componentes usam. Se a API mudar, só esse arquivo muda.
- **Erros tratados na área do catálogo:** se a API cair, header, carrinho e modais continuam funcionando.
- **Login com `useMutation`:** login é uma ação (e não uma leitura de dados), então usa mutação. A resposta traz o token e os dados da empresa, guardados na store.
- **Sessão persistida e validada:** a store de autenticação usa o `persist` do Zustand (`localStorage`), e o token tem validade de 2 horas. Ao abrir o app, ele é validado com `GET /me`: se o servidor responder 401, o logout é automático. Erro de rede não encerra a sessão.
- **Requisições autenticadas em um só lugar:** o `authFetch` anexa o cabeçalho `Authorization` e trata o 401, em vez de repetir isso em cada chamada.
- **Trade-off do token:** o `localStorage` pode ser lido por qualquer script injetado na página (XSS). A mitigação atual é a validade curta. A solução mais robusta (cookie `httpOnly` + refresh token) exige HTTPS nos dois lados e está no roadmap.

## Limitações conhecidas

- Pedidos, histórico e perfil da empresa ainda não são salvos no servidor.
- Os totais do checkout são calculados no front. A API já recalcula preço, desconto e frete e baixa o estoque, e passará a ser a fonte dos valores quando o checkout for integrado.
- Não há *refresh token*: após 2 horas, o usuário entra novamente.

## Roadmap

- [x] Catálogo carregado da API
- [x] Login com JWT e sessão persistida
- [ ] Checkout e histórico de pedidos usando a API
- [ ] Edição do perfil da empresa salva no servidor
- [ ] Testes automatizados
- [ ] Cookie `httpOnly` + refresh token
- [ ] Deploy (front e API)