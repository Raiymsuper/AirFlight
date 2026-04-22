'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
    const [nomadOpen, setNomadOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <header className={styles.header}>
            <div className={styles.topBar}>
                <span className={styles.notice}>
                    Внимание пассажиров, путешествующих в/из Астана с 15 апреля по 31 мая.
                    <a href="#" className={styles.noticeLink}> →</a>
                </span>
            </div>

            <nav className={styles.nav}>
                <div className={styles.navInner}>
                    <Link href="/" className={styles.logo}>
                        <svg width="140" height="32" viewBox="0 0 140 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M16 4L4 28h6l2.5-5h15l2.5 5h6L20 4h-4zm2 6l5.5 11h-11L18 10z" fill="#1a2b4a" />
                            <text x="38" y="22" fontFamily="Outfit, sans-serif" fontSize="14" fontWeight="700" fill="#1a2b4a">air astana</text>
                        </svg>
                    </Link>

                    <div className={`${styles.navLinks} ${mobileOpen ? styles.navLinksOpen : ''}`}>
                        <Link href="/booking/flights" className={styles.navLink}>
                            Бронирование и управление
                        </Link>
                        <Link href="#" className={styles.navLink}>Информация</Link>
                        <div
                            className={styles.navDropdown}
                            onMouseEnter={() => setNomadOpen(true)}
                            onMouseLeave={() => setNomadOpen(false)}
                        >
                            <button className={`${styles.navLink} ${styles.navLinkActive}`}>
                                Nomad Club
                            </button>
                            {nomadOpen && (
                                <div className={styles.dropdown}>
                                    <h4 className={styles.dropdownTitle}>О программе</h4>
                                    <Link href="#" className={styles.dropdownLink}>Программа Nomad Club</Link>
                                    <Link href="#" className={styles.dropdownLink}>Уровни участия и привилегии</Link>
                                    <Link href="#" className={styles.dropdownLink}>Спецпредложения Nomad Club</Link>
                                    <Link href="#" className={styles.dropdownLink}>Накопление баллов</Link>
                                    <Link href="#" className={styles.dropdownLink}>Использование баллов</Link>
                                    <Link href="#" className={styles.dropdownLink}>
                                        Nomad Club Shop <span className={styles.newBadge}>New</span>
                                    </Link>
                                    <Link href="#" className={styles.dropdownLink}>Правила и условия Nomad Club</Link>
                                    <div className={styles.dropdownPromo}>
                                        <div className={styles.promoCard}>
                                            <strong>Nomad Club</strong>
                                            <span>Зарегистрироваться</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                        <Link href="#" className={styles.navLink}>Помощь</Link>
                    </div>

                    <div className={styles.navActions}>
                        <button className={styles.searchBtn} aria-label="Поиск">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
                            </svg>
                        </button>
                        <span className={styles.langSwitch}>GL</span>
                        <span className={styles.langSwitch}>RUS</span>
                        <Link href="#" className={styles.loginBtn}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                            </svg>
                            Войти
                        </Link>
                        <button
                            className={styles.mobileToggle}
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label="Меню"
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M3 12h18M3 6h18M3 18h18" />
                            </svg>
                        </button>
                    </div>
                </div>
            </nav>
        </header>
    );
}
