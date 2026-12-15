/* Render entry point: serves the static site and the /api/chat (Grok) endpoint. */
const path = require('path');
const express = require('express');
const chat = require('./api/chat.js');

const app = express();
app.set('trust proxy', 1);          // Render sits behind a proxy; keeps real visitor IPs for rate limiting
app.use(express.json({ limit: '50kb' }));

app.post('/api/chat', chat);
app.all('/api/chat', (req, res) => res.status(405).json({ error: 'method_not_allowed' }));

// Serve only the public site folders/files (not api/, tools/, package.json, etc.)
app.use('/scripts', express.static(path.join(__dirname, 'scripts')));
app.use('/styles', express.static(path.join(__dirname, 'styles')));
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));

const port = process.env.PORT || 3000;
app.listen(port, '0.0.0.0', () => console.log('Listening on port ' + port));
