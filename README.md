# 🎵 Sistema de Gerenciamento de Coleção Musical

Sistema completo de cadastro e gerenciamento de discos de vinil e CDs, desenvolvido com TypeScript, Node.js, Express e MongoDB.

## 📋 Funcionalidades

- ✅ **CRUD Completo**: Criar, Ler, Atualizar e Deletar registros
- 🎨 **Interface Moderna**: Frontend responsivo e intuitivo
- 🔍 **Sistema de Filtros**: Busca por título, artista, tipo e estado
- 💾 **Persistência de Dados**: Armazenamento em MongoDB
- 🎯 **Validação de Dados**: Validação tanto no frontend quanto no backend
- 📱 **Design Responsivo**: Funciona em desktop e mobile

## 🛠️ Tecnologias Utilizadas

### Backend
- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **TypeScript** - Superset do JavaScript com tipagem
- **MongoDB** - Banco de dados NoSQL
- **MongoDB Driver** - Driver oficial do MongoDB para Node.js

### Frontend
- **HTML5** - Estrutura
- **CSS3** - Estilização moderna
- **JavaScript** - Interatividade
- **Webpack** - Empacotamento de módulos

## 📦 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (versão 18 ou superior) - [Download](https://nodejs.org/)
- **MongoDB** (versão 6 ou superior) - [Download](https://www.mongodb.com/try/download/community)
- **MongoDB Compass** (opcional, para visualização) - [Download](https://www.mongodb.com/try/download/compass)

## 🚀 Instalação e Configuração

### 1. Clone ou navegue até o diretório do projeto

```bash
cd /home/mario/web3/atv05.web3
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure o MongoDB

Certifique-se de que o MongoDB está rodando localmente na porta padrão (27017).

**Linux/Mac:**
```bash
sudo systemctl start mongod
# ou
mongod
```

**Windows:**
```bash
net start MongoDB
# ou execute o MongoDB Compass
```

### 4. Configure as variáveis de ambiente

O arquivo `.env` já está configurado com valores padrão:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/music_collection
```

Você pode alterar estes valores se necessário.

## 🎮 Como Executar

### Modo Desenvolvimento (Recomendado)

Execute tanto o backend quanto o frontend simultaneamente:

```bash
npm run dev
```

Ou execute separadamente:

```bash
# Backend (API)
npm run dev:backend

# Frontend (em outro terminal)
npm run dev:frontend
```

### Modo Produção

1. Compile o projeto:
```bash
npm run build
```

2. Inicie o servidor:
```bash
npm start
```

## 🌐 Acessando a Aplicação

Após iniciar o servidor, acesse:

- **Aplicação Web**: http://localhost:3000
- **API REST**: http://localhost:3000/api

## 📚 Endpoints da API

### Itens da Coleção

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/items` | Lista todos os itens |
| GET | `/api/items/:id` | Busca um item por ID |
| POST | `/api/items` | Cria um novo item |
| PUT | `/api/items/:id` | Atualiza um item |
| DELETE | `/api/items/:id` | Deleta um item |

### Exemplo de Requisição POST

```json
{
  "titulo": "The Dark Side of the Moon",
  "artista": "Pink Floyd",
  "tipo": "vinil",
  "ano": 1973,
  "genero": "Rock Progressivo",
  "gravadora": "Harvest Records",
  "estado": "seminovo",
  "preco": 150.00,
  "dataAquisicao": "2024-01-15",
  "observacoes": "Edição remasterizada"
}
```

## 🎨 Estrutura do Projeto

```
atv05.web3/
├── src/
│   ├── controllers/
│   │   └── musicController.ts    # Controladores da API
│   ├── database/
│   │   └── connection.ts         # Conexão com MongoDB
│   ├── models/
│   │   └── MusicItem.ts          # Modelos de dados
│   ├── routes/
│   │   └── musicRoutes.ts        # Definição de rotas
│   └── server.ts                 # Servidor principal
├── public/
│   ├── index.html                # Interface HTML
│   ├── styles.css                # Estilos CSS
│   └── app.js                    # Lógica do frontend
├── dist/                         # Arquivos compilados
├── package.json                  # Dependências
├── tsconfig.json                 # Configuração TypeScript
├── webpack.config.js             # Configuração Webpack
├── .env                          # Variáveis de ambiente
└── README.md                     # Este arquivo
```

## 📝 Modelo de Dados

```typescript
interface MusicItem {
  _id?: string;
  titulo: string;        // Obrigatório
  artista: string;       // Obrigatório
  tipo: 'vinil' | 'cd';  // Obrigatório
  ano: number;           // Obrigatório
  genero: string;        // Obrigatório
  estado: 'novo' | 'usado' | 'seminovo';  // Obrigatório
  gravadora?: string;    // Opcional
  preco?: number;        // Opcional
  dataAquisicao?: Date;  // Opcional
  observacoes?: string;  // Opcional
}
```

## 🧪 Testando a API

### Usando cURL

```bash
# Listar todos os itens
curl http://localhost:3000/api/items

# Criar um novo item
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Abbey Road",
    "artista": "The Beatles",
    "tipo": "vinil",
    "ano": 1969,
    "genero": "Rock",
    "estado": "usado",
    "preco": 200.00
  }'

# Buscar item por ID
curl http://localhost:3000/api/items/ID_DO_ITEM

# Atualizar item
curl -X PUT http://localhost:3000/api/items/ID_DO_ITEM \
  -H "Content-Type: application/json" \
  -d '{"preco": 250.00}'

# Deletar item
curl -X DELETE http://localhost:3000/api/items/ID_DO_ITEM
```

## 🔧 Scripts Disponíveis

```bash
npm run dev              # Executa backend e frontend em desenvolvimento
npm run dev:backend      # Executa apenas o backend
npm run dev:frontend     # Executa apenas o frontend
npm run build            # Compila o projeto completo
npm run build:backend    # Compila apenas o backend
npm run build:frontend   # Compila apenas o frontend
npm start                # Inicia o servidor em produção
```

## 🐛 Troubleshooting

### MongoDB não conecta

1. Verifique se o MongoDB está rodando:
```bash
sudo systemctl status mongod
```

2. Verifique a conexão:
```bash
mongosh
```

### Porta 3000 já está em uso

Altere a porta no arquivo `.env`:
```env
PORT=3001
```

### Erros de TypeScript

Reinstale as dependências:
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📦 Usando MongoDB Compass

1. Abra o MongoDB Compass
2. Conecte-se em: `mongodb://localhost:27017`
3. Navegue até o banco de dados: `music_collection`
4. Visualize a coleção: `music_items`

## 🎯 Próximos Passos

Possíveis melhorias para o projeto:

- [ ] Autenticação de usuários
- [ ] Upload de imagens das capas
- [ ] Exportação de dados (CSV, PDF)
- [ ] Gráficos e estatísticas
- [ ] Sistema de empréstimo
- [ ] API de busca avançada
- [ ] Integração com APIs de música (Spotify, Discogs)

## 📄 Licença

Este projeto foi desenvolvido para fins educacionais.

## 👨‍💻 Autor

Desenvolvido como atividade prática de desenvolvimento web.

---

**Dúvidas ou problemas?** Verifique se todas as dependências foram instaladas corretamente e se o MongoDB está rodando.
# atv05.web3
