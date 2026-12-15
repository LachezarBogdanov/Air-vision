import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import styles from './PlaneMap.module.css'
import Aside from '../Aside/Aside';
import { useEffect, useState } from 'react';
import L from 'leaflet';

const createPlaneIcon = (heading) => L.divIcon({
    className: '',
    html: `
        <div style="
            transform: rotate(${heading ?? 0}deg);
            font-size: 24px;
            color: #2563eb;
            text-shadow: 0 0 3px white;
        ">✈</div>
    `,
    iconSize: [30, 30],
    iconAnchor: [15, 15]
});

export default function PlaneMap() {
    const sofiaAirport = [42.6967, 23.4114];
    const [aircraft, setAircraft] = useState([]);

    useEffect(() => {
        const fetchAircraft = async () => {
            try {
                const response = await fetch('/api/airport/SOF/aircraft');

                if (!response.ok) {
                    throw new Error('Failed to fetch aircraft');
                }

                const data = await response.json();
                console.log(data);
                
                setAircraft(data.aircraft || []);
            } catch (error) {
                console.error('Error fetching aircraft:', error);
            }
        };

        fetchAircraft();

        const interval = setInterval(fetchAircraft, 10000);

        return () => clearInterval(interval);
    }, []);


    return (
        <>
            <div className={styles["app-shell"]}>
                <Aside />
                <main className={styles["main-content"]}>
                    <div style={{ width: '100%', height: '600px' }}>
                        <MapContainer
                            center={sofiaAirport}
                            zoom={11}
                            style={{ width: '100%', height: '100%' }}
                        >
                            <TileLayer
                                attribution='&copy; OpenStreetMap contributors'
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />

                            <Marker position={sofiaAirport}>
                                <Popup>
                                    Летище София (SOF)
                                </Popup>
                            </Marker>
                            {aircraft.map((plane) => (
                                <Marker
                                    key={plane.icao24}
                                    position={[plane.latitude, plane.longitude]}
                                    icon={createPlaneIcon(plane.heading)}
                                >
                                    <Popup>
                                        <strong>{plane.callsign}</strong>
                                        <br />
                                        ICAO24: {plane.icao24}
                                        <br />
                                        Държава: {plane.originCountry}
                                        <br />
                                        Височина: {plane.altitude ?? 'Няма данни'} m
                                        <br />
                                        Скорост: {plane.velocity ?? 'Няма данни'} m/s
                                        <br />
                                        Посока: {plane.heading ?? 'Няма данни'}°
                                    </Popup>
                                </Marker>
                            ))}
                        </MapContainer>
                    </div>
                </main>
            </div>
        </>
    );
};
