import { Router } from 'express';
import fs from 'node:fs';
import path from 'node:path';

const routes = Router();

routes.get('/', (req, res) => {
    res.send('It works');
});

routes.get('/api/config', (req, res) => {
    try {
        const configDir = '/config';
        const config = {};

        const files = fs.readdirSync(configDir);

        for(const file of files) {
            const filePath = path.join(configDir, file);
            config[file] = fs.readFileSync(filePath, 'utf-8').trim();
        }

        res.json(config);
    } catch (error) {
        console.error('Error reading ConfigMap:', error);
        res.status(500).json({
            error: 'Could not read ConfigMap files'
        });
    }
})

export default routes;

