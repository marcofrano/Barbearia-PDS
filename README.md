# Barbearia — Sistema de Agendamento

Aplicação web para gestão de atendimentos em barbearias. Clientes se cadastram, veem os serviços,
marcam horário com um barbeiro e acompanham seus agendamentos. Barbeiros veem a fila do dia e
atualizam o status de cada atendimento. O sistema impede automaticamente horários sobrepostos.

Trabalho final de **Processo de Desenvolvimento de Software** — Bacharelado em Sistemas de Informação, UFU
(Prof.ª Fabíola S. F. Pereira). Grupo 2: Marcos Franco Oliveira Junior, Vitor Silva Guedson,
Caio Machado e Alex Ribeiro da Mata.

---

## Funcionalidades (escopo)

| Papel | Pode fazer |
|---|---|
| **Cliente** | Cadastrar-se, ver serviços, agendar horário, ver e cancelar os próprios agendamentos |
| **Barbeiro** | Cadastrar-se (com o código de acesso da barbearia), ver a fila do dia, atualizar o status |

- Status do atendimento: `agendado` → `em atendimento` → `concluído`, ou `cancelado` (pelo cliente).
- Serviços (Corte, Barba, Corte + Barba) são fixos, carregados por script de seed.
- **Fora do escopo:** pagamento, notificações, relatórios, fotos, recuperação de senha, admin,
  cadastro de serviços pela tela, slots de horário, JWT/OAuth.

O projeto é **propositalmente simples**: o foco da avaliação é o processo Scrum (Jira + Wiki).

## Stack

| Parte | Tecnologia | Em uma frase |
|---|---|---|
| Frontend | React + Vite | React monta as telas; Vite roda o projeto localmente |
| Rotas do front | react-router-dom | Troca de tela (login, serviços, agendar, painel) |
| Backend | Node.js + Express | API que recebe pedidos do front e aplica as regras |
| Banco | SQLite (`better-sqlite3`) | Banco num arquivo só, nada para instalar |
| Linguagem | JavaScript | Mesma linguagem nas duas pontas, sem TypeScript |

O backend é **orientado a objetos em camadas**: `Controller → Service → Repository → banco`.
Classes de domínio: `Usuario` (base), `Cliente` e `Barbeiro` (herdam de `Usuario`), `Servico`, `Agendamento`.

## Como instalar e rodar

Pré-requisitos: [Node.js](https://nodejs.org/) 20 ou superior e Git.

```bash
git clone https://github.com/marcofrano/Barbearia-PDS.git
cd Barbearia-PDS
npm install      # instala a raiz, o backend e o frontend de uma vez
npm run dev      # sobe backend e frontend juntos
```

Depois abra **http://localhost:5173** (tela de login). Para conferir se a API está no ar, abra
http://localhost:3001/api/status.

| O quê | Endereço |
|---|---|
| Frontend (telas) | http://localhost:5173 |
| Backend (API) | http://localhost:3001/api/status |

- **Banco de dados:** é criado sozinho em `backend/barbearia.db` na primeira vez que o backend sobe,
  já com os serviços de exemplo. Para recomeçar do zero, apague esse arquivo e rode `npm run dev` de novo.
- O frontend repassa as chamadas `/api` para o backend (proxy do Vite), então não precisa configurar CORS.
- Para parar, `Ctrl + C` no terminal.

| Comando (na raiz) | O que faz |
|---|---|
| `npm install` | Instala as dependências de tudo |
| `npm run dev` | Sobe backend (com recarga automática) e frontend |
| `npm run seed` | Carrega os serviços de exemplo no banco (se ainda não existirem) |

**Deu erro no `npm install`?** Confira se o Node é 20 ou superior (`node -v`). Se o erro citar
`better-sqlite3` ou `node-gyp`, avise o grupo: essa biblioteca baixa um binário pronto e não deveria
precisar compilar nada.

## Estrutura de pastas

```
/
├── package.json        # "npm run dev" sobe backend e frontend juntos
├── backend/src/
│   ├── server.js, app.js
│   ├── database/       # connection.js, schema.sql, seed.js
│   ├── models/  repositories/  services/  controllers/  routes/
└── frontend/src/
    ├── pages/          # Login, Cadastro, Servicos, Agendar, MeusAgendamentos, PainelBarbeiro
    ├── components/
    └── services/       # chamadas à API com fetch
```

O arquivo do banco (`.db`) **não vai para o Git**: cada um gera o seu localmente com o `schema.sql` e o `seed.js`.

## Como pegar e entregar uma tarefa

1. No Jira, escolha uma **subtarefa da sprint atual**, atribua a você e mova para **Em andamento**.
2. Atualize a `main`:
   ```bash
   git checkout main
   git pull
   ```
3. Crie uma branch com a chave da tarefa:
   ```bash
   git checkout -b SCRUM-21-endpoint-cadastro
   ```
4. Trabalhe em **commits pequenos**, um ao fim de cada parte da tarefa, sempre com a chave do Jira:
   ```bash
   git add .
   git commit -m "SCRUM-21: valida e-mail duplicado no cadastro"
   ```
5. Terminou? Traga as novidades da `main`, teste de novo e envie:
   ```bash
   git pull origin main
   npm run dev          # confira se tudo funciona
   git push -u origin SCRUM-21-endpoint-cadastro
   ```
6. Abra um **Pull Request** para a `main` no GitHub.
   Faça o merge quando estiver funcionando. **Nunca deixe a `main` quebrada.**
7. Mova a subtarefa para **Concluído no dia em que terminar** (o burndown depende disso).
   Se travar ou atrasar, comente o motivo no card (vira material de "transbordo" na Wiki).
8. Com todas as subtarefas feitas e os critérios de aceite atendidos, mova a história para Concluído.

### Convenções

- Branch: `SCRUM-XX-descricao-curta` (minúsculas, hífens, sem acento).
- Commit: `SCRUM-XX: o que foi feito` (português, imperativo).
- Código de domínio em português (`Agendamento`, `cancelar`); interface e mensagens de erro em português.
- Sem dependências novas além de `cors`, `concurrently` e `bcryptjs` sem combinar com o grupo.

## Cronograma

| Período | Sprint |
|---|---|
| 28/10 – 02/11 | Sprint 1 — backlog e decisões iniciais |
| 04/11 – 11/11 | Sprint 2 — estrutura base, cadastro, login (SCRUM-10, 11, 12) |
| 14/11 – 22/11 | Sprint 3 — catálogo, agendar, conflito, meus agendamentos |
| 25/11 – 29/11 | Sprint 4 — cancelar, painel do barbeiro, status |
| 02/12 | Relatório na Wiki + seminário |
