📦 API de Gerenciamento de Pedidos - Jitterbit Challenge
https://img.shields.io/badge/Node.js-18+-green.svg
https://img.shields.io/badge/Express-4.x-blue.svg
https://img.shields.io/badge/MongoDB-7.x-green.svg
https://img.shields.io/badge/License-MIT-yellow.svg

API RESTful desenvolvida para o teste técnico da Jitterbit, permitindo o gerenciamento completo de pedidos com transformação de dados, validações e operações CRUD.

🚀 Funcionalidades
✅ CRUD Completo de pedidos

✅ Transformação de dados (mapping) conforme especificação

✅ Validações robustas de entrada

✅ Tratamento de erros com respostas HTTP adequadas

✅ Endpoints RESTful seguindo boas práticas

✅ Banco de dados MongoDB com Mongoose ODM

✅ Documentação completa da API

✅ Código modular e bem organizado

📋 Endpoints da API
POST /order - Criar pedido
Cria um novo pedido com transformação automática dos dados.

Request Body:

json
{
  "numeroPedido": "v10089015vdb-01",
  "valorTotal": 10000,
  "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
  "items": [
    {
      "idItem": "2434",
      "quantidadeltem": 1,
      "valorItem": 1000
    }
  ]
}
Response (201 Created):

json
{
  "message": "Pedido criado com sucesso",
  "order": {
    "orderId": "v10089015vdb",
    "value": 10000,
    "creationDate": "2023-07-19T12:24:11.529Z",
    "items": [
      {
        "productId": 2434,
        "quantity": 1,
        "price": 1000
      }
    ]
  }
}
GET /order/:orderId - Buscar pedido
Retorna um pedido específico pelo ID.

Response (200 OK):

json
{
  "_id": "64dab8a0f6b7183237d307f6",
  "orderId": "v10089015vdb",
  "value": 10000,
  "creationDate": "2023-07-19T12:24:11.529Z",
  "items": [...],
  "__v": 0
}
GET /order - Listar todos os pedidos
Retorna todos os pedidos cadastrados.

PUT /order/:orderId - Atualizar pedido
Atualiza um pedido existente.

DELETE /order/:orderId - Excluir pedido
Remove um pedido do sistema.

🛠️ Transformação de Dados
A API realiza automaticamente o mapping dos campos:

Campo Original → Campo Transformado
numeroPedido → orderId
valorTotal → value
dataCriacao → creationDate
idItem → productId (convertido para número)
quantidadeltem → quantity
valorItem → price
🏗️ Arquitetura
text
pedidos-api/
├── src/
│   ├── controllers/     # Lógica de negócio
│   ├── models/          # Modelos do MongoDB
│   ├── routes/          # Definição de rotas
│   ├── middleware/      # Middlewares personalizados
│   ├── config/          # Configurações (DB, etc.)
│   └── app.js          # Configuração do Express
├── server.js           # Ponto de entrada
├── package.json
├── .env
└── README.md
⚙️ Configuração do Ambiente
Pré-requisitos
Node.js 18+

MongoDB (local ou Atlas)

npm ou yarn

Instalação
Clone o repositório:

bash
git clone https://github.com/seu-usuario/pedidos-api.git
cd pedidos-api
Instale as dependências:

bash
npm install
Configure as variáveis de ambiente:

bash
cp .env.example .env
Edite o .env:

env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/pedidos_db
# Para MongoDB Atlas:
# MONGODB_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/pedidos_db
Inicie o MongoDB:

bash
# Windows (se instalado localmente):
mongod

# macOS:
brew services start mongodb-community

# Ou use MongoDB Atlas (nuvem)
Execute a aplicação:

bash
# Modo desenvolvimento (com hot reload):
npm run dev

# Modo produção:
npm start
Teste a API:

bash
curl http://localhost:3000/
🧪 Testando a API
Com cURL:
bash
# Criar pedido
curl -X POST http://localhost:3000/order \
  -H "Content-Type: application/json" \
  -d '{
    "numeroPedido": "v10089015vdb-01",
    "valorTotal": 10000,
    "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
    "items": [
      {
        "idItem": "2434",
        "quantidadeltem": 1,
        "valorItem": 1000
      }
    ]
  }'

# Buscar pedido
curl http://localhost:3000/order/v10089015vdb

# Listar todos
curl http://localhost:3000/order
Com Postman:
Importe a collection docs/Jitterbit-API.postman_collection.json

Configure o environment com BASE_URL=http://localhost:3000

Execute os requests

📊 Modelo de Dados
MongoDB Collection: orders
javascript
{
  orderId: String,      // Identificador único do pedido
  value: Number,        // Valor total
  creationDate: Date,   // Data de criação
  items: [              // Array de itens
    {
      productId: Number,
      quantity: Number,
      price: Number
    }
  ]
}
🔧 Scripts Disponíveis
bash
npm run dev      # Inicia com nodemon (hot reload)
npm start        # Inicia em produção
npm test         # Executa testes (a implementar)
npm run lint     # Verifica estilo de código
🛡️ Tratamento de Erros
A API retorna códigos HTTP apropriados:

Código	Situação
200	Sucesso na operação
201	Recurso criado com sucesso
400	Dados inválidos na requisição
404	Recurso não encontrado
409	Conflito (ID duplicado)
500	Erro interno do servidor
Exemplo de erro:

json
{
  "error": "Pedido não encontrado",
  "details": "Nenhum pedido com orderId v10089015vdb foi encontrado"
}
🚀 Deploy
Para produção:
Configure variáveis de ambiente no servidor

Instale PM2 para gerenciamento de processos:

bash
npm install -g pm2
pm2 start server.js --name pedidos-api
pm2 save
pm2 startup
Docker (opcional):
dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
📚 Documentação Adicional
Especificação OpenAPI/Swagger

Collection do Postman

Diagrama de sequência

🤝 Contribuindo
Fork o projeto

Crie uma branch para sua feature (git checkout -b feature/AmazingFeature)

Commit suas mudanças (git commit -m 'Add some AmazingFeature')

Push para a branch (git push origin feature/AmazingFeature)

Abra um Pull Request

📄 Licença
Este projeto está sob a licença MIT. Veja o arquivo LICENSE para detalhes.

👥 Autores
Seu Nome - @kitinport1

🙏 Agradecimentos
Equipe Jitterbit pelo desafio técnico

Comunidade Node.js e Express

MongoDB pela excelente documentação
