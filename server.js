const express = require('express');

const app = express();
const port = process.env.PORT || 5000;

app.get('/', (_req, res) => {
  res.send('Hello from your Node.js HTTP server!');
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
  });
}

module.exports = app;
