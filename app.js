const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({status: 'healthy', timestamp: new Date().toISOString()}));
  } else {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end(`
      <html>
        <body>
          <h1>🚀 Podman CI/CD Demo</h1>
          <p>Built and deployed with self-hosted GitHub Actions runners!</p>
          <p>Built on: ${new Date().toISOString()}</p>
        </body>
      </html>
    `);
  }
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
  console.log(\`Server running on port \${PORT}\`);
});
