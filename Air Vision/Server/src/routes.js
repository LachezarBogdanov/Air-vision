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

routes.get('/api/airport/SOF/aircraft', async (req, res) => {
    try {
        const response = await fetch(
            'https://opensky-network.org/api/states/all?lamin=41.5&lomin=22.0&lamax=44.0&lomax=24.5'
        );

        if (!response.ok) {
            return res.status(response.status).json({
                error: 'OpenSky API request failed'
            });
        }

        const data = await response.json();

        const aircraft = (data.states || [])
            .filter(state => state[5] !== null && state[6] !== null)
            .map(state => ({
                icao24: state[0],
                callsign: state[1]?.trim() || 'Unknown',
                originCountry: state[2],
                longitude: state[5],
                latitude: state[6],
                altitude: state[7],
                velocity: state[9],
                heading: state[10],
                verticalRate: state[11]
            }));

        res.json({
            time: data.time,
            count: aircraft.length,
            aircraft
        });

    } catch (error) {
        console.error('Error fetching aircraft:', error);

        res.status(500).json({
            error: 'Could not fetch aircraft data'
        });
    }
});

export default routes;

