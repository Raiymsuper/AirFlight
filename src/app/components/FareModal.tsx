import styles from './FareModal.module.css';

interface FareModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSelect: (fareType: string) => void;
}

export default function FareModal({ isOpen, onClose, onSelect }: FareModalProps) {
    if (!isOpen) return null;

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <button className={styles.closeBtn} onClick={onClose}>✕</button>

                <div className={styles.header}>
                    <div className={styles.headerImage}>
                        <img src="https://airastana.com/Portals/0/Images/Booking/fare-families/economy-placeholder.jpg" alt="Economy" />
                    </div>
                    <div className={styles.headerText}>
                        <h2>Выберите тариф</h2>
                        <p>Эконом класс</p>
                    </div>
                </div>

                <div className={styles.grid}>
                    {/* Partially Flexible */}
                    <div className={styles.fareCard}>
                        <div className={styles.fareHeader}>
                            <h3>Эконом <br />Частично гибкий</h3>
                            <div className={styles.price}>803.2 USD</div>
                        </div>
                        <ul className={styles.features}>
                            <li><span className={styles.check}>✓</span> Баллы Nomad Club: 50%</li>
                            <li><span className={styles.check}>✓</span> Ручная кладь: 1 x 8кг</li>
                            <li><span className={styles.check}>✓</span> Багаж: 1 x 23кг</li>
                            <li><span className={styles.check}>✓</span> Перебронирование: Платно</li>
                            <li><span className={styles.check}>✓</span> Возврат: Платно</li>
                            <li className={styles.disabled}><span className={styles.cross}>✕</span> Предварительный выбор места: Платно</li>
                        </ul>
                        <button className="btn btn-gold" onClick={() => onSelect('partially_flexible')}>
                            ВЫБРАТЬ
                        </button>
                    </div>

                    {/* Fully Flexible */}
                    <div className={`${styles.fareCard} ${styles.featured}`}>
                        <div className={styles.fareHeader}>
                            <h3>Эконом <br />Полностью гибкий</h3>
                            <div className={styles.price}>950.0 USD</div>
                        </div>
                        <ul className={styles.features}>
                            <li><span className={styles.check}>✓</span> Баллы Nomad Club: 100%</li>
                            <li><span className={styles.check}>✓</span> Ручная кладь: 1 x 8кг</li>
                            <li><span className={styles.check}>✓</span> Багаж: 1 x 23кг</li>
                            <li><span className={styles.check}>✓</span> Перебронирование: Бесплатно</li>
                            <li><span className={styles.check}>✓</span> Возврат: Бесплатно</li>
                            <li><span className={styles.check}>✓</span> Предварительный выбор места: Бесплатно</li>
                        </ul>
                        <button className="btn btn-navy" onClick={() => onSelect('fully_flexible')}>
                            ВЫБРАТЬ
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
