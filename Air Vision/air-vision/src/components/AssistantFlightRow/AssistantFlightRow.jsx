import styles from './AssistantFlightRow.module.css'

export default function AssistantFlightRow({
    flight,
    selectedFlight,
    handleSelectFlight
}) {
    return (
        <>
            <div
                key={flight.id}
                className={[
                    styles['flight-row'],
                    selectedFlight?.id === flight.id
                        ? styles['selected']
                        : ''
                ].join(' ')}
                onClick={() =>
                    handleSelectFlight(flight)
                }
            >
                <div className={styles['flight-number']}>
                    <strong>{flight.number}</strong>
                    <span>
                        SOF → {flight.destination}
                    </span>
                </div>

                <div className={styles['flight-time']}>
                    <strong>{flight.time}</strong>

                    <span
                        className={
                            flight.status === 'Delayed'
                                ? styles['status-delayed']
                                : flight.status === 'Boarding'
                                    ? styles['status-boarding']
                                    : styles['status-ontime']
                        }
                    >
                        {flight.status}
                    </span>
                </div>

                <span className={styles['flight-arrow']}>
                    →
                </span>
            </div>
        </>
    );
};
