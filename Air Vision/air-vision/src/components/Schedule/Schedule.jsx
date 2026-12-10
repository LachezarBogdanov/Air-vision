import { useState } from 'react';
import Aside from '../Aside/Aside';
import styles from './Schedule.module.css'
import ScheduleRow from './ScheduleRow/ScheduleRow';

const flights = {
    // --- DEPARTURES (14 полета) ---
    "FB451": {
        type: "departures",
        flightNumber: "FB451",
        airline: "Bulgaria Air",
        toFrom: "SOF -> LHR",
        terminal: "T2",
        gate: "B4",
        time: "17:20",
        status: "On Time"
    },
    "W64302": {
        type: "departures",
        flightNumber: "W64302",
        airline: "Wizz Air",
        toFrom: "SOF -> FCO",
        terminal: "T1",
        gate: "A7",
        time: "17:45",
        status: "Boarding"
    },
    "LH1703": {
        type: "departures",
        flightNumber: "LH1703",
        airline: "Lufthansa",
        toFrom: "SOF -> FRA",
        terminal: "T2",
        gate: "B9",
        time: "18:10",
        status: "Delayed"
    },
    "TK1028": {
        type: "departures",
        flightNumber: "TK1028",
        airline: "Turkish Airlines",
        toFrom: "SOF -> IST",
        terminal: "T2",
        gate: "B2",
        time: "18:35",
        status: "Scheduled"
    },
    "FR9941": {
        type: "departures",
        flightNumber: "FR9941",
        airline: "Ryanair",
        toFrom: "SOF -> STN",
        terminal: "T1",
        gate: "A3",
        time: "19:00",
        status: "On Time"
    },
    "OS794": {
        type: "departures",
        flightNumber: "OS794",
        airline: "Austrian Airlines",
        toFrom: "SOF -> VIE",
        terminal: "T2",
        gate: "B6",
        time: "19:25",
        status: "On Time"
    },
    "AF5085": {
        type: "departures",
        flightNumber: "AF5085",
        airline: "Air France",
        toFrom: "SOF -> CDG",
        terminal: "T2",
        gate: "B8",
        time: "19:50",
        status: "Scheduled"
    },
    "BA891": {
        type: "departures",
        flightNumber: "BA891",
        airline: "British Airways",
        toFrom: "SOF -> LHR",
        terminal: "T2",
        gate: "B5",
        time: "20:15",
        status: "On Time"
    },
    "W64389": {
        type: "departures",
        flightNumber: "W64389",
        airline: "Wizz Air",
        toFrom: "SOF -> BCN",
        terminal: "T1",
        gate: "A9",
        time: "20:40",
        status: "Delayed"
    },
    "FB437": {
        type: "departures",
        flightNumber: "FB437",
        airline: "Bulgaria Air",
        toFrom: "SOF -> MAD",
        terminal: "T2",
        gate: "B1",
        time: "21:05",
        status: "Scheduled"
    },
    "QR228": {
        type: "departures",
        flightNumber: "QR228",
        airline: "Qatar Airways",
        toFrom: "SOF -> DOH",
        terminal: "T2",
        gate: "B11",
        time: "21:30",
        status: "On Time"
    },
    "FR6214": {
        type: "departures",
        flightNumber: "FR6214",
        airline: "Ryanair",
        toFrom: "SOF -> CIA",
        terminal: "T1",
        gate: "A2",
        time: "21:55",
        status: "Boarding"
    },
    "LO632": {
        type: "departures",
        flightNumber: "LO632",
        airline: "LOT Polish Airlines",
        toFrom: "SOF -> WAW",
        terminal: "T2",
        gate: "B7",
        time: "22:20",
        status: "Scheduled"
    },
    "A3961": {
        type: "departures",
        flightNumber: "A3961",
        airline: "Aegean Airlines",
        toFrom: "SOF -> ATH",
        terminal: "T2",
        gate: "B3",
        time: "22:45",
        status: "On Time"
    },

    // --- ARRIVALS (14 полета) ---
    "BA412": {
        type: "arrivals",
        flightNumber: "BA412",
        airline: "British Airways",
        toFrom: "LGW -> SOF",
        terminal: "T2",
        gate: "B11",
        time: "17:15",
        status: "Landed"
    },
    "W64415": {
        type: "arrivals",
        flightNumber: "W64415",
        airline: "Wizz Air",
        toFrom: "MXP -> SOF",
        terminal: "T1",
        gate: "A5",
        time: "17:40",
        status: "On Time"
    },
    "LH1708": {
        type: "arrivals",
        flightNumber: "LH1708",
        airline: "Lufthansa",
        toFrom: "MUC -> SOF",
        terminal: "T2",
        gate: "B3",
        time: "18:05",
        status: "Delayed"
    },
    "FR5821": {
        type: "arrivals",
        flightNumber: "FR5821",
        airline: "Ryanair",
        toFrom: "BGY -> SOF",
        terminal: "T1",
        gate: "A8",
        time: "18:30",
        status: "On Time"
    },
    "FB484": {
        type: "arrivals",
        flightNumber: "FB484",
        airline: "Bulgaria Air",
        toFrom: "AMS -> SOF",
        terminal: "T2",
        gate: "B7",
        time: "18:55",
        status: "Scheduled"
    },
    "TK1031": {
        type: "arrivals",
        flightNumber: "TK1031",
        airline: "Turkish Airlines",
        toFrom: "SAW -> SOF",
        terminal: "T2",
        gate: "B2",
        time: "19:20",
        status: "On Time"
    },
    "A3964": {
        type: "arrivals",
        flightNumber: "A3964",
        airline: "Aegean Airlines",
        toFrom: "SKG -> SOF",
        terminal: "T2",
        gate: "B9",
        time: "19:45",
        status: "Scheduled"
    },
    "OS797": {
        type: "arrivals",
        flightNumber: "OS797",
        airline: "Austrian Airlines",
        toFrom: "ZRH -> SOF",
        terminal: "T2",
        gate: "B6",
        time: "20:10",
        status: "Delayed"
    },
    "W64509": {
        type: "arrivals",
        flightNumber: "W64509",
        airline: "Wizz Air",
        toFrom: "DTM -> SOF",
        terminal: "T1",
        gate: "A2",
        time: "20:35",
        status: "On Time"
    },
    "AF5088": {
        type: "arrivals",
        flightNumber: "AF5088",
        airline: "Air France",
        toFrom: "LYS -> SOF",
        terminal: "T2",
        gate: "B10",
        time: "21:00",
        status: "Scheduled"
    },
    "FR7304": {
        type: "arrivals",
        flightNumber: "FR7304",
        airline: "Ryanair",
        toFrom: "CRL -> SOF",
        terminal: "T1",
        gate: "A7",
        time: "21:25",
        status: "On Time"
    },
    "LO635": {
        type: "arrivals",
        flightNumber: "LO635",
        airline: "LOT Polish Airlines",
        toFrom: "KRK -> SOF",
        terminal: "T2",
        gate: "B4",
        time: "21:50",
        status: "Scheduled"
    },
    "QR231": {
        type: "arrivals",
        flightNumber: "QR231",
        airline: "Qatar Airways",
        toFrom: "AUH -> SOF",
        terminal: "T2",
        gate: "B12",
        time: "22:15",
        status: "On Time"
    },
    "FB466": {
        type: "arrivals",
        flightNumber: "FB466",
        airline: "Bulgaria Air",
        toFrom: "FCO -> SOF",
        terminal: "T2",
        gate: "B1",
        time: "22:40",
        status: "Landed"
    }
};

export default function Schedule({
    type
}) {
    const [flightStatus, setFlightStatus] = useState(type || 'departures');
    const [selectedAirline, setSelectedAirline] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filteredFlights = Object.values(flights).filter((flight) => {
        const matchedType = flight.type === flightStatus;
        const matchedAirline = !selectedAirline || flight.airline.toLowerCase() === selectedAirline.toLowerCase();
        const matchedStatus = !selectedStatus || flight.status.toLowerCase() === selectedStatus.toLowerCase();
        const matchesSearch = 
            !normalizedQuery ||
            flight.flightNumber.toLowerCase().includes(normalizedQuery) ||
            flight.airline.toLowerCase().includes(normalizedQuery) ||
            flight.toFrom.toLowerCase().includes(normalizedQuery) ||
            flight.terminal.toLowerCase().includes(normalizedQuery) ||
            flight.gate.toLowerCase().includes(normalizedQuery) ||
            flight.time.toLowerCase().includes(normalizedQuery) ||
            flight.status.toLowerCase().includes(normalizedQuery);

        return matchedType && matchedAirline && matchedStatus && matchesSearch;
    });
    const flightsCount = filteredFlights.length;
    
    return (
        <>
            <div className={styles["schedule-shell"]}>
                <Aside />

                <main className={styles["main-content"]}>
                    <header className={styles["page-title"]}>
                        <div>
                            <span className={styles.eyebrow}>FLIGHT INFORMATION</span>
                            <h1>Flight Schedule</h1>
                            <p>
                                Check departures and arrivals at SkyView International Airport.
                            </p>
                        </div>
                        <div className={styles["date-chip"]}>
                            ▦ <span id="today-date">Airport schedule</span>
                        </div>
                    </header>

                    <div className={styles.toolbar}>
                        <div className={styles.tabs}>
                            <button
                                className={`${styles.tab} ${flightStatus == 'departures' ? styles.active : ''}`}
                                data-type="departures"
                                onClick={() => setFlightStatus('departures')}
                            >
                                Departures
                            </button>
                            <button
                                className={`${styles.tab} ${flightStatus == 'arrivals' ? styles.active : ''}`}
                                data-type="arrivals"
                                onClick={() => setFlightStatus('arrivals')}
                            >
                                Arrivals
                            </button>
                        </div>

                        <div className={styles.filters}>
                            <input
                                id="flight-search"
                                type="search"
                                placeholder="Search flight, destination or airline..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />

                            <select
                                id="airline-filter"
                                value={selectedAirline}
                                onChange={(e) => setSelectedAirline(e.target.value)}
                            >
                                <option value="">All airlines</option>
                                <option value="Lufthansa">Lufthansa</option>
                                <option value="SAS">SAS</option>
                                <option value="Wizz Air">Wizz Air</option>
                                <option value="Ryanair">Ryanair</option>
                                <option value="British Airways">British Airways</option>
                                <option value="Turkish Airlines">Turkish Airlines</option>
                                <option value="Air France">Air France</option>
                                <option value="Iberia">Iberia</option>
                                <option value="United Airlines">United Airlines</option>
                            </select>

                            <select
                                id="status-filter"
                                value={selectedStatus}
                                onChange={(e) => setSelectedStatus(e.target.value)}
                            >
                                <option value="">All statuses</option>
                                <option value="On time">On time</option>
                                <option value="Boarding">Boarding</option>
                                <option value="Delayed">Delayed</option>
                                <option value="Arrived">Arrived</option>
                            </select>
                        </div>
                    </div>

                    <section className={`${styles.panel} ${styles["table-panel"]}`}>
                        <div className={styles["table-top"]}>
                            <div>
                                <h3 id="schedule-label">Departures</h3>
                                <p id="flight-count">{flightsCount} flights listed</p>
                            </div>
                            <span className={styles["live-dot"]}>● Sample data</span>
                        </div>

                        <div className={styles["table-scroll"]}>
                            <table id="flight-table">
                                <thead>
                                    <tr>
                                        <th>Flight</th>
                                        <th>Airline</th>
                                        <th>To / From</th>
                                        <th>Terminal</th>
                                        <th>Gate</th>
                                        <th>Time</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredFlights.length > 0 ? (
                                        filteredFlights.map((flight) => (
                                            <ScheduleRow
                                                key={flight.flightNumber}
                                                flightNumber={flight.flightNumber}
                                                airline={flight.airline}
                                                gate={flight.gate}
                                                status={flight.status}
                                                terminal={flight.terminal}
                                                time={flight.time}
                                                toFrom={flight.toFrom}
                                            />
                                        )
                                        )
                                    ) : <tr id="no-flights" className={`${styles["empty-state"]}`}>
                                        <td colSpan={7}>No flights match your filters.</td>
                                    </tr>
                                    }
                                </tbody>
                            </table>
                        </div>


                    </section>

                    <footer>
                        © 2026 SkyView International Airport{" "}
                        <span>Demo information · Not live flight data</span>
                    </footer>
                </main>
            </div>
        </>
    );
};
