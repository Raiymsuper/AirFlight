'use client';

import { useState } from 'react';
import BookingStepper from '@/app/components/BookingStepper';
import Link from 'next/link';
import styles from './page.module.css';

export default function BookingSummary() {
    const [detailsOpen, setDetailsOpen] = useState(true);

    return (
        <div className={styles.page}>
            <BookingStepper currentStep={4} />

            <div className="container">
                <div className={styles.layout}>
                    <div className={styles.main}>
                        <h1 className={styles.title}>Детали бронирования</h1>

                        {/* Flight Details Collapsible */}
                        <div className={styles.collapsible}>
                            <div
                                className={styles.collapsibleHeader}
                                onClick={() => setDetailsOpen(!detailsOpen)}
                            >
                                <span>Алматы → Лондон, 25 апреля</span>
                                <span>{detailsOpen ? '▲' : '▼'}</span>
                            </div>
                            {detailsOpen && (
                                <div className={styles.collapsibleContent}>
                                    <div className={styles.flightDetail}>
                                        <div className={styles.flightMeta}>
                                            <span className={styles.airline}>Air Astana</span>
                                            <span className={styles.number}>KC 123</span>
                                        </div>
                                        <div className={styles.flightTimes}>
                                            <div className={styles.timePoint}>
                                                <strong>13:00</strong>
                                                <span>ALA</span>
                                            </div>
                                            <div className={styles.duration}>2ч 15м</div>
                                            <div className={styles.timePoint}>
                                                <strong>15:15</strong>
                                                <span>LHR</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Passenger Summary */}
                        <div className={styles.passengerSummary}>
                            <h3>Пассажиры</h3>
                            <div className={styles.passRow}>
                                <span>Пассажир 1: MR BEKA</span>
                                <span className={styles.passNomad}>Nomad Club: 123456789</span>
                            </div>
                        </div>

                        {/* ESG IMPACT DASHBOARD - Final Summary */}
                        <div className={styles.impactDashboard}>
                            <div className={styles.impactHeader}>
                                <div className={styles.impactBadge}><span>🌱</span> Вклад в планету</div>
                                <h2>Программа Green Miles</h2>
                            </div>

                            <div className={styles.impactGrid}>
                                <div className={styles.impactCard}>
                                    <div className={styles.impactIcon}>🌍</div>
                                    <div className={styles.impactText}>
                                        <strong>238 кг CO₂</strong>
                                        <span>Будет компенсировано</span>
                                    </div>
                                </div>
                                <div className={styles.impactCard}>
                                    <div className={styles.impactIcon}>🌳</div>
                                    <div className={styles.impactText}>
                                        <strong>4 дерева</strong>
                                        <span>Будет высажено</span>
                                    </div>
                                </div>
                                <div className={styles.impactCard}>
                                    <div className={styles.impactIcon}>🌊</div>
                                    <div className={styles.impactText}>
                                        <strong>Аральское море</strong>
                                        <span>Поддержка региона</span>
                                    </div>
                                </div>
                            </div>

                            <p className={styles.impactFooter}>
                                Спасибо за ваш ответственный выбор! Вы получите сертификат компенсации на электронную почту после завершения бронирования.
                            </p>
                        </div>

                        {/* Terms and Conditions */}
                        <div className={styles.terms}>
                            <label className={styles.checkbox}>
                                <input type="checkbox" />
                                <span>Я подтверждаю, что ознакомлен и согласен с <a href="#">Условиями перевозки</a> и <a href="#">Правилами тарифа</a>.</span>
                            </label>
                        </div>
                    </div>

                    {/* Price Sidebar */}
                    <aside className={styles.sidebar}>
                        <div className={styles.priceCard}>
                            <h3>Итого к оплате</h3>
                            <div className={styles.priceBreakdown}>
                                <div className={styles.row}>
                                    <span>Тариф (1 Взрослый)</span>
                                    <span>803.20 USD</span>
                                </div>
                                <div className={styles.row}>
                                    <span>Таксы и сборы</span>
                                    <span>45.50 USD</span>
                                </div>
                                {/* ESG Line Item */}
                                <div className={`${styles.row} ${styles.esgLine}`}>
                                    <span>🌿 Компенсация CO₂</span>
                                    <span>5.00 USD</span>
                                </div>
                                <div className={`${styles.row} ${styles.total}`}>
                                    <span>Итого</span>
                                    <span>853.70 USD</span>
                                </div>
                            </div>

                            {/* Nomad club teaser */}
                            <div className={styles.nomadTeaser}>
                                <p>Вы получите <strong>1,250 баллов</strong> Nomad Club за этот перелет.</p>
                            </div>

                            <button className="btn btn-gold btn-lg btn-block">ОПЛАТИТЬ</button>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
