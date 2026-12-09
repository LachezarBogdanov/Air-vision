import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import routes from './routes.js';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.resolve(__dirname, '../../air-vision/dist');

app.use(routes);
app.use(express.static(distPath));

app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(4173, '0.0.0.0', () => {
    console.log('Server is running on port 4173');
});