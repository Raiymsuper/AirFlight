'use client';

import { useState } from 'react';
import BookingStepper from '@/app/components/BookingStepper';
import FareModal from '@/app/components/FareModal';
import Link from 'next/link';
import styles from './page.module.css';

const flights = [
    {
        id: 'KC-123',
        departureTime: '13:00',
        arrivalTime: '15:15',
        from: 'ALA',
        to: 'LHR',
        duration: '2ч 15м',
        price: 803.2,
        economyTitle: 'Эконом от',
        businessTitle: 'Бизнес от',
        businessPrice: 1540.5,
        co2: '238 кг CO₂'
    },
    {
        id: 'KC-456',
        departureTime: '18:30',
        arrivalTime: '20:45',
        from: 'ALA',
        to: 'LHR',
        duration: '2ч 15м',
        price: 920.0,
        economyTitle: 'Эконом от',
        businessTitle: 'Бизнес от',
        businessPrice: 1600.0,
        co2: '242 кг CO₂'
    }
];

const dates = [
    { day: '25 апр.', price: '803 USD', active: true },
    { day: '26 апр.', price: '850 USD' },
    { day: '27 апр.', price: '920 USD' },
    { day: '28 апр.', price: '803 USD' },
    { day: '29 апр.', price: '1,050 USD' },
    { day: '30 апр.', price: '803 USD' },
    { day: '01 мая', price: '950 USD' },
];

export default function FlightSelection() {
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedFlight, setSelectedFlight] = useState<any>(null);

    const handleSelectFlight = (flight: any) => {
        setSelectedFlight(flight);
        setModalOpen(true);
    };

    return (
        <div className={styles.page}>
            <BookingStepper currentStep={1} />

            <div className={styles.routeHeader}>
                <div className="container">
                    <div className={styles.routeInfo}>
                        <h1>Алматы (ALA) → Лондон (LHR)</h1>
                        <p>25 апр. 2026, 1 пассажир(ы)</p>
                    </div>
                </div>
            </div>

            <div className="container">
                {/* Date Carousel */}
                <div className={styles.dateCarousel}>
                    <button className={styles.navBtn}>❮</button>
                    <div className={styles.dates}>
                        {dates.map((d, i) => (
                            <div key={i} className={`${styles.dateItem} ${d.active ? styles.dateActive : ''}`}>
                                <span className={styles.day}>{d.day}</span>
                                <span className={styles.price}>{d.price}</span>
                            </div>
                        ))}
                    </div>
                    <button className={styles.navBtn}>❯</button>
                </div>

                {/* Filters and Actions */}
                <div className={styles.actionRow}>
                    <div className={styles.filters}>
                        <button className={styles.filterBtn}>Фильтры</button>
                        <button className={styles.filterBtn}>Сортировка</button>
                    </div>
                    <div className={styles.nomadToggle}>
                        <span>Показать стоимость в баллах</span>
                        <label className="toggle">
                            <input type="checkbox" />
                            <span className="toggle-slider"></span>
                        </label>
                    </div>
                </div>

                {/* Flight List */}
                <div className={styles.flightList}>
                    {flights.map((flight) => (
                        <div key={flight.id} className={styles.flightCard}>
                            <div className={styles.flightMain}>
                                <div className={styles.timeInfo}>
                                    <div className={styles.timeBox}>
                                        <span className={styles.time}>{flight.departureTime}</span>
                                        <span className={styles.airport}>{flight.from}</span>
                                    </div>
                                    <div className={styles.durationBox}>
                                        <span className={styles.line} />
                                        <span className={styles.duration}>{flight.duration}</span>
                                    </div>
                                    <div className={styles.timeBox}>
                                        <span className={styles.time}>{flight.arrivalTime}</span>
                                        <span className={styles.airport}>{flight.to}</span>
                                    </div>
                                </div>

                                <div className={styles.airlineInfo}>
                                    <span className={styles.flightId}>{flight.id}</span>
                                    {/* ESG Badge Integration */}
                                    <div className="eco-badge">
                                        <span>🌿</span> {flight.co2}
                                    </div>
                                </div>
                            </div>

                            <div className={styles.fareOptions}>
                                <div
                                    className={styles.fareBox}
                                    onClick={() => handleSelectFlight(flight)}
                                >
                                    <span className={styles.fareLabel}>{flight.economyTitle}</span>
                                    <span className={styles.farePrice}>{flight.price.toFixed(1)} USD</span>
                                </div>
                                <div className={styles.fareBox}>
                                    <span className={styles.fareLabel}>{flight.businessTitle}</span>
                                    <span className={styles.farePrice}>{flight.businessPrice.toFixed(1)} USD</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <FareModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                onSelect={() => window.location.href = '/booking/confirm'}
            />
        </div>
    );
}
