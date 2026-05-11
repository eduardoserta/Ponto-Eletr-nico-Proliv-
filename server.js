# Ponto Eletrônico — Consultório

Sistema de ponto eletrônico web para consultório.

## Funcionalidades
- Login para secretárias e administrador
- Registro de entrada, saída para almoço, retorno e saída
- Painel admin com visualização de todos os registros
- Edição de registros com justificativa obrigatória
- Log de auditoria completo
- Exportação CSV para contador
- Cadastro de novas funcionárias pelo admin
- Redefinição de senhas pelo admin

## Logins padrão (altere as senhas após o primeiro acesso!)
| Usuário    | Login      | Senha         | Perfil       |
|------------|------------|---------------|--------------|
| Ana Paula  | ana        | Ana@1234      | Secretária   |
| Fernanda   | fernanda   | Fernanda@1234 | Secretária   |
| Admin      | admin      | Admin@123     | Administrador|

## Deploy no Render

1. Suba este repositório no GitHub
2. No Render, crie um novo **Web Service**
3. Conecte o repositório do GitHub
4. Configure:
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Em **Environment Variables**, adicione:
   - `SESSION_SECRET` → qualquer string longa e aleatória (ex: `meu-consultorio-ponto-2024-xkj92`)
   - `DB_PATH` → `/opt/render/project/src/data/ponto.db`
6. Em **Disks** (aba do serviço), adicione um disco persistente:
   - **Mount Path:** `/opt/render/project/src/data`
   - **Size:** 1 GB (suficiente)
7. Clique em **Deploy** — pronto!

> ⚠️ O disco persistente é fundamental para que os dados não se percam a cada deploy.

## Desenvolvimento local
```bash
npm install
npm start
# Acesse http://localhost:3000
```
