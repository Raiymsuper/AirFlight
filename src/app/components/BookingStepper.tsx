import styles from './BookingStepper.module.css';

interface BookingStepperProps {
    currentStep: number;
}

const steps = [
    { icon: '✈️', label: 'Выбор рейса' },
    { icon: '👤', label: 'Информация о пассажире' },
    { icon: '🎁', label: 'Услуги' },
    { icon: '📋', label: 'Детали бронирования' },
    { icon: '💳', label: 'Оплата' },
];

export default function BookingStepper({ currentStep }: BookingStepperProps) {
    return (
        <div className={styles.stepper}>
            {steps.map((step, index) => {
                const stepNum = index + 1;
                const isCompleted = stepNum < currentStep;
                const isActive = stepNum === currentStep;

                return (
                    <div
                        key={index}
                        className={`${styles.step} ${isActive ? styles.active : ''} ${isCompleted ? styles.completed : ''}`}
                    >
                        <span className={styles.icon}>
                            {isCompleted ? (
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                            ) : (
                                step.icon
                            )}
                        </span>
                        <span className={styles.label}>{step.label}</span>
                        {index < steps.length - 1 && <div className={styles.connector} />}
                    </div>
                );
            })}
        </div>
    );
}
