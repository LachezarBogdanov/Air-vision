import { Router } from 'express';
import fs from 'node:fs';
import path from 'node:path';

const routes = Router();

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
        // Координати на летище София, радиус 25 морски мили
        const response = await fetch(
            'https://api.adsb.lol/v2/point/42.6967/23.4114/25'
        );

        if (!response.ok) {
            return res.status(response.status).json({
                error: 'adsb.lol API request failed'
            });
        }

        const data = await response.json();

        const aircraft = (data.ac || [])
            .filter(state => state.lat != null && state.lon != null)
            .map(state => ({
                icao24: state.hex,
                callsign: state.flight?.trim() || 'Unknown',
                registration: state.r || null,
                aircraftType: state.t || null,
                latitude: state.lat,
                longitude: state.lon,
                altitude: state.alt_baro ?? null,
                velocity: state.gs ?? null,
                heading: state.track ?? null
            }));

        res.json({
            time: data.now,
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

