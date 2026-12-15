
import { useState } from 'react';
import styles from './AirPortAssistant.module.css';
import Aside from '../Aside/Aside';
import AssistantFlightRow from '../AssistantFlightRow/AssistantFlightRow';
import SelectedFlight from '../SelectedFlight/SelectedFlight';
import GuideThrough from '../GuideThrough/GuideThrough';

const flights = [
    {
        id: 1,
        number: 'FB 432',
        destination: 'London',
        time: '14:30',
        status: 'On time'
    },
    {
        id: 2,
        number: 'W6 4412',
        destination: 'Rome',
        time: '15:10',
        status: 'Delayed'
    },
    {
        id: 3,
        number: 'FR 6301',
        destination: 'Barcelona',
        time: '16:20',
        status: 'On time'
    },
    {
        id: 4,
        number: 'FB 973',
        destination: 'Paris',
        time: '17:00',
        status: 'Boarding'
    }
];

function AirportAssistant() {
    const [flightNumber, setFlightNumber] = useState('');
    const [showDepartures, setShowDepartures] = useState(false);
    const [selectedFlight, setSelectedFlight] = useState(null);
    const [showGuide, setShowGuide] = useState(false);
    const [completedSteps, setCompletedSteps] = useState([]);

    const filteredFlights = flights.filter((flight) =>
        flight.number.toLowerCase().includes(flightNumber.trim().toLowerCase())
    );

    const handleSearch = () => {
        if (!flightNumber.trim()) return;

        setSelectedFlight(null);
        setShowGuide(false);
        setShowDepartures(true);
    };

    const handleShowFlights = () => {
        setFlightNumber('');
        setSelectedFlight(null);
        setShowGuide(false);
        setShowDepartures(true);
    };

    const handleSelectFlight = (flight) => {
        setSelectedFlight(flight);
        setCompletedSteps([]);
    };

    const handleStartGuide = () => {
        setCompletedSteps([]);
        setShowGuide(true);
        setShowDepartures(false);
    };

    const handleBackToFlights = () => {
        setShowGuide(false);
        setShowDepartures(true);
    };

    return (
        <div className={styles['airport-layout']}>
            <Aside />

            <main className={styles['airport-assistant']}>

                {!showGuide && (
                    <>
                        <section className={styles['airport-hero']}>
                            <div className={styles['hero-overlay']}>
                                <div className={styles['hero-content']}>
                                    <span className={styles['hero-badge']}>
                                        SOFIA AIRPORT · TERMINAL 2
                                    </span>

                                    <h1>
                                        Your journey<br />starts here.
                                    </h1>

                                    <p>
                                        Let Air Vision guide you through every
                                        step of your airport journey.
                                    </p>

                                    <div className={styles['hero-info']}>
                                        <span>✈ Easy navigation</span>
                                        <span>● Flight information</span>
                                    </div>
                                </div>

                                <div className={styles['hero-plane']}>
                                    ✈
                                </div>
                            </div>
                        </section>

                        <section className={styles['airport-content']}>

                            <div className={styles['airport-title']}>
                                <span className={styles['section-label']}>
                                    FLIGHT ASSISTANT
                                </span>

                                <h2>Let's find your flight</h2>

                                <p>
                                    Choose how you want to find your departure.
                                </p>
                            </div>

                            <div className={styles['airport-options']}>

                                <section className={styles['airport-card']}>
                                    <div className={styles['card-icon']}>⌕</div>

                                    <h3>Search your flight</h3>

                                    <p>
                                        Enter your flight number and find all
                                        the information you need.
                                    </p>

                                    <input
                                        type="text"
                                        placeholder="Example: FB 432"
                                        value={flightNumber}
                                        onChange={(e) =>
                                            setFlightNumber(e.target.value)
                                        }
                                    />

                                    <button onClick={handleSearch}>
                                        Find my flight <span>→</span>
                                    </button>
                                </section>

                                <section className={styles['airport-card']}>
                                    <div className={styles['card-icon']}>✈</div>

                                    <h3>All departing flights</h3>

                                    <p>
                                        Explore all departures from Sofia Airport
                                        Terminal 2.
                                    </p>

                                    <div className={styles['card-spacer']}></div>

                                    <button onClick={handleShowFlights}>
                                        Explore departures <span>→</span>
                                    </button>
                                </section>

                            </div>

                            {showDepartures && (
                                <section className={styles['departures-section']}>

                                    <div className={styles['departures-heading']}>
                                        <div>
                                            <span className={styles['section-label']}>
                                                SOFIA AIRPORT · T2
                                            </span>

                                            <h2>
                                                {flightNumber.trim()
                                                    ? 'Search results'
                                                    : 'Departing flights'}
                                            </h2>
                                        </div>

                                        <button
                                            className={styles['close-departures']}
                                            onClick={() => {
                                                setShowDepartures(false);
                                                setSelectedFlight(null);
                                                setFlightNumber('');
                                            }}
                                        >
                                            ✕
                                        </button>
                                    </div>

                                    {filteredFlights.length > 0 ? (
                                        <div className={styles['departures-list']}>

                                            {filteredFlights.map((flight) => (
                                                <AssistantFlightRow
                                                    key={flight.id} 
                                                    flight={flight}
                                                    selectedFlight={selectedFlight}
                                                    handleSelectFlight={handleSelectFlight}
                                                />
                                            ))}

                                        </div>
                                    ) : (
                                        <p className={styles['no-flights']}>
                                            No flights found. Check the flight number.
                                        </p>
                                    )}

                                    {selectedFlight && (
                                        <SelectedFlight 
                                            selectedFlight={selectedFlight}
                                            startGuide={handleStartGuide}
                                        />
                                    )}

                                </section>
                            )}

                        </section>
                    </>
                )}

                {showGuide && selectedFlight && (
                    <GuideThrough 
                        backToFlights={handleBackToFlights}
                        selectedFlight={selectedFlight}
                        completedSteps={completedSteps}
                        setCompletedSteps={setCompletedSteps}
                        setShowGuide={setShowGuide}
                        setShowDepartures={setShowDepartures}
                    />
                )}

                <div className={styles['airport-footer']}>
                    <span>Air Vision</span>
                    <span>Your personal airport assistant.</span>
                </div>

            </main>
        </div>
    );
}

export default AirportAssistant;
