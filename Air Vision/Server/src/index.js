import express from 'express';
import routes from './routes.js';

const app = express();

app.use(routes);

app.listen(4173, '0.0.0.0', () => {
    console.log('Backend server is running on port 4173');
});
