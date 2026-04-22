'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  const [tripType, setTripType] = useState<'round' | 'one'>('round');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [tab, setTab] = useState<'buy' | 'manage' | 'status'>('buy');

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Прямые рейсы по Казахстану и миру
          </h1>
          <p className={styles.heroSub}>Узнать больше</p>
        </div>

        {/* Booking Widget */}
        <div className={styles.bookingWidget}>
          <div className={styles.bookingTabs}>
            <button
              className={`${styles.bookingTab} ${tab === 'buy' ? styles.bookingTabActive : ''}`}
              onClick={() => setTab('buy')}
            >
              Купить
            </button>
            <button
              className={`${styles.bookingTab} ${tab === 'manage' ? styles.bookingTabActive : ''}`}
              onClick={() => setTab('manage')}
            >
              Моя бронь/Регистрация
            </button>
            <button
              className={`${styles.bookingTab} ${tab === 'status' ? styles.bookingTabActive : ''}`}
              onClick={() => setTab('status')}
            >
              Статус рейса
            </button>
          </div>

          <div className={styles.bookingBody}>
            <div className={styles.tripTypeRow}>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="tripType"
                  checked={tripType === 'round'}
                  onChange={() => setTripType('round')}
                />
                <span>Туда и обратно</span>
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="tripType"
                  checked={tripType === 'one'}
                  onChange={() => setTripType('one')}
                />
                <span>В одну сторону</span>
              </label>
              <div className={styles.checkOptions}>
                <label className={styles.checkLabel}>
                  <input type="checkbox" /> Купить в тенге
                </label>
                <label className={styles.checkLabel}>
                  <input type="checkbox" /> Только возвратные билеты
                </label>
                <label className={styles.checkLabel}>
                  <input type="checkbox" /> Купить за баллы Nomad
                </label>
              </div>
            </div>

            <div className={styles.searchRow}>
              <div className={styles.routeFields}>
                <div className={styles.fieldGroup}>
                  <input
                    type="text"
                    placeholder="Откуда"
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    className={styles.input}
                  />
                  <button className={styles.swapBtn} aria-label="Поменять">⇆</button>
                  <input
                    type="text"
                    placeholder="Куда"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    className={styles.input}
                  />
                </div>
                <input type="date" className={styles.input} placeholder="Когда" />
                {tripType === 'round' && (
                  <input type="date" className={styles.input} placeholder="Обратно" />
                )}
                <div className={styles.passengerSelect}>
                  <span className={styles.passLabel}>Пассажиры</span>
                  <span className={styles.passValue}>1 Пассажир</span>
                </div>
              </div>
              <Link href="/booking/flights" className={`btn btn-gold btn-lg ${styles.searchBtn}`}>
                ПОИСК
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ESG Green Miles Section */}
      <section className={styles.esgSection}>
        <div className="container">
          <div className={styles.esgGrid}>
            <div className={styles.esgMainCard}>
              <div className={styles.esgBadge}>
                <span>🌿</span> Green Miles
              </div>
              <h2 className={styles.esgTitle}>
                Летайте ответственно с Green Miles
              </h2>
              <p className={styles.esgDesc}>
                Компенсируйте углеродный след вашего полёта через нашу программу
                экологических инициатив. Каждый вклад направляется на восстановление
                Аральского моря, высадку деревьев и развитие зелёной энергетики в Казахстане.
              </p>
              <Link href="/booking/flights" className="btn btn-green btn-lg">
                Рассчитать свой след
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <div className={styles.esgStats}>
              <div className={styles.statCard}>
                <span className={styles.statNumber}>12,450</span>
                <span className={styles.statLabel}>тонн CO₂ компенсировано</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statNumber}>85,000+</span>
                <span className={styles.statLabel}>деревьев высажено</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statNumber}>700K</span>
                <span className={styles.statLabel}>участников Nomad Club</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statNumber}>3</span>
                <span className={styles.statLabel}>ESG проекта в Казахстане</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
