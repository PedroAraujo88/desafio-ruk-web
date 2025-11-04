🌐 `frontend/web/README.md` (Repositório do Frontend Web)

Este `README` explica a configuração do Frontend, que exige o Backend rodando na porta 3000.

```markdown
# 🌐 DESAFIO RUK - FRONTEND WEB

Este repositório contém o aplicativo web desenvolvido com Next.js, responsável pela interface de Login, Cadastro e Dashboard.

## 🛠️ Tecnologias Utilizadas

-   **Framework:** Next.js
-   **Estilização:** Tailwind CSS
-   **Gerenciamento de Estado/API:** Apollo Client
-   **GraphQL:** Codegen para tipagem segura
-   **Configuração:** Uso de 'installConfig: legacy-peer-deps' para garantir 'npm install' limpo.

## ⚙️ Como Iniciar o Projeto Web

### Pré-requisitos

1.  O serviço **Backend API** deve estar rodando em `http://localhost:3000` (Recomenda-se usar o Docker Compose).

### Passos de Execução

1.  **Navegue** para a pasta raiz deste repositório.
2.  **Instale as dependências:**
    ```bash
    npm install
    ```
3.  **Inicie o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```

### Endpoints

| Funcionalidade | URL |
| **Aplicação Web** | `http://localhost:3001` |

---
## 🔑 Credenciais de Teste

| Email | Senha |
| `teste8@desafio.com` | `SenhaSegura123` |
