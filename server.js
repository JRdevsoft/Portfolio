// server.js
const http    = require('http');
const handler = require('serve-handler');

const PORT = parseInt(process.env.PORT, 10) || 4200;

const server = http.createServer((req, res) => {
  // Sirve la carpeta 'www' y redirige TODO a index.html (SPA)
  return handler(req, res, {
    public: 'www/browser',
    rewrites: [
      { source: '**', destination: '/index.html' }
    ]
  });
});

const port = process.env.PORT || 3000;
server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

