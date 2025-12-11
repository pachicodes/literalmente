# Projeto "Literalmente"

Esta aplicação verifica se o uso da palavra "literalmente" em uma frase está correto (sentido denotativo) ou incorreto (sentido figurado/hipérbole), utilizando a IA do Google Gemini.

## Estrutura

- `client/`: Frontend em Vue.js (Vite)
- `server/`: Backend em Node.js (Express)

## Pré-requisitos

1. Node.js instalado.
2. Uma chave de API do Google Gemini. Você pode obter uma gratuitamente em [Google AI Studio](https://aistudio.google.com/).

## Configuração

### 1. Backend

1. Entre na pasta `server`:
   ```bash
   cd server
   ```
2. Instale as dependências (se ainda não fez):
   ```bash
   npm install
   ```
3. Abra o arquivo `.env` e cole sua chave da API do Gemini:
   ```env
   GEMINI_API_KEY=cole_sua_chave_aqui
   ```
4. Inicie o servidor:
   ```bash
   node index.js
   ```
   O servidor rodará em `http://localhost:3000`.

### 2. Frontend

1. Abra um novo terminal e entre na pasta `client`:
   ```bash
   cd client
   ```
2. Instale as dependências (se ainda não fez):
   ```bash
   npm install
   ```
3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
4. Abra o navegador no link indicado (geralmente `http://localhost:5173`).

## Como usar

1. Digite uma frase no campo de texto.
2. Clique em "Verificar".
3. Veja o veredito e a explicação.
