// app.js - Servidor mínimo
const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ 
        message: 'API funcionando!',
        timestamp: new Date().toISOString(),
        path: req.url
    }));
});

const PORT = 3000;
server.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ Servidor HTTP rodando em http://localhost:${PORT}`);
    console.log(`🌐 Também acessível em http://127.0.0.1:${PORT}`);
    console.log(`📌 Pressione Ctrl+C para parar`);
});


server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
        console.log(`❌ Porta ${PORT} já está em uso!`);
        console.log(`🔄 Tente: netstat -ano | findstr :3000`);
    } else {
        console.log('❌ Erro no servidor:', error.message);
    }
});