import styles from './ScheduleRow.module.css'

export default function ScheduleRow({
    flightNumber,
    airline,
    toFrom,
    terminal,
    gate,
    time,
    status
}) {
    return (
        <>
            <tr data-type="departures" data-airline="Lufthansa" data-status="Boarding">
                <td><b>{flightNumber}</b></td>
                <td>
                    <span className={styles["airline-name"]}>
                        <span className={`${styles["airline-logo"]} ${styles.lufthansa}`}>✈</span>
                        {airline}
                    </span>
                </td>
                <td>{toFrom}</td>
                <td>{terminal}</td>
                <td>{gate}</td>
                <td>{time}</td>
                <td><span className={`${styles.status} ${styles.boarding}`}>{status}</span></td>
            </tr>
        </>
    );
};
