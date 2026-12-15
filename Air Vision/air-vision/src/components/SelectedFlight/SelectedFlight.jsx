import styles from './SelectedFlight.module.css'

export default function SelectedFlight({
    selectedFlight,
    startGuide
}) {
    return (
        <>
            <div className={styles['selected-flight']}>
                <span className={styles['section-label']}>
                    SELECTED FLIGHT
                </span>

                <h3>{selectedFlight.number}</h3>

                <p>
                    Destination: {selectedFlight.destination}
                </p>

                <p>
                    Departure: {selectedFlight.time}
                </p>

                <button onClick={startGuide}>
                    Continue to airport guide →
                </button>
            </div>
        </>
    );
};
