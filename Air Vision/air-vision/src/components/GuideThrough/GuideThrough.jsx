import TerminalMap from '../TerminalMap/TerminalMap';
import styles from './GuideThrough.module.css'

const airportSteps = [
    {
        id: 1,
        title: 'Check-in',
        icon: '🧳',
        description: 'Register for your flight and drop off your baggage if needed.',
        instructions: [
            'Check whether you have already checked in online.',
            'If you have baggage to check, find your airline check-in desk.',
            'Keep your boarding pass and travel documents ready.'
        ]
    },
    {
        id: 2,
        title: 'Security check',
        icon: '🛂',
        description: 'Pass through the airport security screening.',
        instructions: [
            'Follow the signs to Security Control.',
            'Prepare your liquids and electronic devices as instructed.',
            'Place your belongings in the trays and pass through screening.'
        ]
    },
    {
        id: 3,
        title: 'Find your gate',
        icon: '✈️',
        description: 'Find your departure gate and make your way there.',
        instructions: [
            'Check the airport departure screens for your flight.',
            'Confirm your gate number, as it can change.',
            'Follow the signs to your departure gate.'
        ]
    },
    {
        id: 4,
        title: 'Boarding',
        icon: '🎫',
        description: 'Get ready to board your aircraft.',
        instructions: [
            'Wait near your departure gate.',
            'Listen for boarding announcements.',
            'Show your boarding pass and travel document when requested.'
        ]
    }
];

export default function GuideThrough({
    backToFlights,
    selectedFlight,
    completedSteps,
    setCompletedSteps,
    setShowGuide,
    setShowDepartures
}) {

    const handleCompleteStep = () => {
        if (currentStepIndex === -1) return;

        const currentStep = airportSteps[currentStepIndex];

        setCompletedSteps((previous) => [
            ...previous,
            currentStep.id
        ]);
    };

    const currentStepIndex = airportSteps.findIndex(
        (step) => !completedSteps.includes(step.id)
    );

    const progress = Math.round(
        (completedSteps.length / airportSteps.length) * 100
    );

  return (
    <>
        <TerminalMap />
        <section className={styles['guide-section']}>
        
                                <button
                                    className={styles['guide-back']}
                                    onClick={backToFlights}
                                >
                                    ← Back to flights
                                </button>
        
                                <div className={styles['guide-header']}>
                                    <span className={styles['section-label']}>
                                        YOUR AIRPORT JOURNEY
                                    </span>
        
                                    <h1>Let's get you to your gate.</h1>
        
                                    <p>
                                        Follow these steps and we'll guide you
                                        through your airport journey.
                                    </p>
                                </div>
        
                                <div className={styles['guide-flight-card']}>
                                    <div>
                                        <span>YOUR FLIGHT</span>
                                        <h2>{selectedFlight.number}</h2>
                                        <p>
                                            Sofia (SOF) → {selectedFlight.destination}
                                        </p>
                                    </div>
        
                                    <div className={styles['guide-flight-time']}>
                                        <span>DEPARTURE</span>
                                        <h2>{selectedFlight.time}</h2>
                                        <p>Terminal 2</p>
                                    </div>
                                </div>
        
                                <div className={styles['guide-progress']}>
                                    <div className={styles['guide-progress-info']}>
                                        <strong>Your progress</strong>
                                        <span>
                                            {completedSteps.length} of {airportSteps.length} completed
                                        </span>
                                    </div>
        
                                    <div className={styles['progress-track']}>
                                        <div
                                            className={styles['progress-fill']}
                                            style={{ width: `${progress}%` }}
                                        />
                                    </div>
                                </div>
        
                                <div className={styles['guide-steps']}>
                                    {airportSteps.map((step, index) => {
                                        const isCompleted = completedSteps.includes(step.id);
                                        const isCurrent = index === currentStepIndex;
        
                                        return (
                                            <div
                                                key={step.id}
                                                className={[
                                                    styles['guide-step'],
                                                    isCompleted ? styles['step-completed'] : '',
                                                    isCurrent ? styles['step-current'] : ''
                                                ].join(' ')}
                                            >
                                                <div className={styles['step-icon']}>
                                                    {isCompleted ? '✓' : step.icon}
                                                </div>
        
                                                <div className={styles['step-content']}>
                                                    <div className={styles['step-heading']}>
                                                        <span>
                                                            STEP {step.id}
                                                        </span>
        
                                                        {isCompleted && (
                                                            <span className={styles['step-status']}>
                                                                COMPLETED
                                                            </span>
                                                        )}
        
                                                        {isCurrent && (
                                                            <span className={styles['step-status-current']}>
                                                                CURRENT STEP
                                                            </span>
                                                        )}
                                                    </div>
        
                                                    <h3>{step.title}</h3>
        
                                                    <p>{step.description}</p>
        
                                                    {isCurrent && (
                                                        <div className={styles['step-instructions']}>
                                                            <strong>What you need to do:</strong>
        
                                                            <ul>
                                                                {step.instructions.map((instruction, i) => (
                                                                    <li key={i}>{instruction}</li>
                                                                ))}
                                                            </ul>
        
                                                            <button
                                                                onClick={handleCompleteStep}
                                                            >
                                                                Mark as completed →
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
        
                                {currentStepIndex === -1 && (
                                    <div className={styles['guide-finished']}>
                                        <div className={styles['finished-icon']}>
                                            ✓
                                        </div>
        
                                        <h2>You're all set!</h2>
        
                                        <p>
                                            You've completed all the steps.
                                            Have a great flight!
                                        </p>
        
                                        <button
                                            onClick={() => {
                                                setShowGuide(false);
                                                setShowDepartures(true);
                                            }}
                                        >
                                            Back to flights
                                        </button>
                                    </div>
                                )}
        
                            </section>
    </>
  );
};
