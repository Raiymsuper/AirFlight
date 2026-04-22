'use client';

import BookingStepper from '@/app/components/BookingStepper';
import Link from 'next/link';
import styles from './page.module.css';

export default function RouteConfirmation() {
    return (
        <div className={styles.page}>
            <BookingStepper currentStep={1} />

            <div className="container">
                <div className={styles.card}>
                    <h1 className={styles.title}>Ваш маршрут</h1>

                    <div className={styles.itinerary}>
                        <div className={styles.segment}>
                            <div className={styles.date}>Четверг, 25 апреля 2026</div>
                            <div className={styles.flightRow}>
                                <div className={styles.leg}>
                                    <div className={styles.timeBox}>
                                        <span className={styles.time}>13:00</span>
                                        <span className={styles.airport}>Алматы (ALA)</span>
                                    </div>
                                    <div className={styles.arrow}>→</div>
                                    <div className={styles.timeBox}>
                                        <span className={styles.time}>15:15</span>
                                        <span className={styles.airport}>Лондон (LHR)</span>
                                    </div>
                                </div>
                                <div className={styles.meta}>
                                    <span className={styles.id}>KC-123</span>
                                    <span className={styles.cabin}>Эконом гибкий</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={styles.ecoSummary}>
                        <div className={styles.ecoIcon}>🌿</div>
                        <div className={styles.ecoText}>
                            <h3>Экологический след</h3>
                            <p>Ваш перелет создаст <strong>238 кг CO₂</strong>. В программе Green Miles вы сможете компенсировать этот след на следующем этапе.</p>
                        </div>
                    </div>

                    <div className={styles.actions}>
                        <Link href="/booking/flights" className="btn btn-outline">ИЗМЕНИТЬ РЕЙС</Link>
                        <Link href="/booking/passenger" className="btn btn-gold btn-lg">ПРОДОЛЖИТЬ</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
