'use client';

import { useState } from 'react';
import BookingStepper from '@/app/components/BookingStepper';
import Link from 'next/link';
import styles from './page.module.css';

export default function Services() {
    const [offsetEnabled, setOffsetEnabled] = useState(false);
    const [offsetLevel, setOffsetLevel] = useState('100'); // 25, 100, 200
    const [payWithMiles, setPayWithMiles] = useState(false);

    const offsetPrice = payWithMiles ? 500 : 5.0; // USD or Miles
    const currency = payWithMiles ? 'миль' : 'USD';

    return (
        <div className={styles.page}>
            <BookingStepper currentStep={3} />

            <div className="container">
                <h1 className={styles.title}>Дополнительные услуги</h1>

                {/* Core Privileges Grid */}
                <div className={styles.privilegesGrid}>
                    <div className={styles.privilegeCard}>
                        <div className={styles.privilegeIcon}>💼</div>
                        <div className={styles.privilegeText}>
                            <h3>Багаж</h3>
                            <p>Включено: 1 x 23кг</p>
                        </div>
                        <button className="btn btn-outline btn-sm">ИЗМЕНИТЬ</button>
                    </div>
                    <div className={styles.privilegeCard}>
                        <div className={styles.privilegeIcon}>💺</div>
                        <div className={styles.privilegeText}>
                            <h3>Выбор места</h3>
                            <p>Предварительный выбор</p>
                        </div>
                        <button className="btn btn-gold btn-sm">ВЫБРАТЬ</button>
                    </div>
                    <div className={styles.privilegeCard}>
                        <div className={styles.privilegeIcon}>🍽️</div>
                        <div className={styles.privilegeText}>
                            <h3>Питание</h3>
                            <p>Специальное питание</p>
                        </div>
                        <button className="btn btn-outline btn-sm">ВЫБРАТЬ</button>
                    </div>
                </div>

                {/* ESG Green Miles Section */}
                <div className={`${styles.esgCard} ${offsetEnabled ? styles.esgActive : ''}`}>
                    <div className={styles.esgHeader}>
                        <div className={styles.esgTitleBlock}>
                            <div className={styles.esgBadge}><span>🌿</span> Green Miles</div>
                            <h2>Компенсация углеродного следа</h2>
                        </div>
                        <label className="toggle">
                            <input
                                type="checkbox"
                                checked={offsetEnabled}
                                onChange={() => setOffsetEnabled(!offsetEnabled)}
                            />
                            <span className="toggle-slider"></span>
                        </label>
                    </div>

                    <div className={styles.esgBody}>
                        <div className={styles.esgInfo}>
                            <p>Ваш рейс Алматы → Лондон производит <strong>238 кг CO₂</strong>. </p>
                            <p className={styles.esgSecondary}>
                                Помогите нам восстановить экосистему Аральского моря и высадить саксаул в степях Казахстана.
                            </p>
                        </div>

                        {offsetEnabled && (
                            <div className={styles.esgControls}>
                                <div className={styles.levelSelector}>
                                    <label>Уровень компенсации:</label>
                                    <div className={styles.levelButtons}>
                                        <button
                                            className={offsetLevel === '25' ? styles.levelActive : ''}
                                            onClick={() => setOffsetLevel('25')}
                                        >25%</button>
                                        <button
                                            className={offsetLevel === '100' ? styles.levelActive : ''}
                                            onClick={() => setOffsetLevel('100')}
                                        >100%</button>
                                        <button
                                            className={offsetLevel === '200' ? styles.levelActive : ''}
                                            onClick={() => setOffsetLevel('200')}
                                        >200%</button>
                                    </div>
                                </div>

                                <div className={styles.paymentSelector}>
                                    <label>Способ оплаты:</label>
                                    <div className={styles.payToggle}>
                                        <button
                                            className={!payWithMiles ? styles.payActive : ''}
                                            onClick={() => setPayWithMiles(false)}
                                        >Картой</button>
                                        <button
                                            className={payWithMiles ? styles.payActive : ''}
                                            onClick={() => setPayWithMiles(true)}
                                        >Милями Nomad</button>
                                    </div>
                                </div>

                                <div className={styles.impactVisual}>
                                    <div className={styles.impactItem}>
                                        <span className={styles.impactIcon}>🌳</span>
                                        <span className={styles.impactValue}>4 дерева</span>
                                        <span className={styles.impactLabel}>будет высажено</span>
                                    </div>
                                    <div className={styles.impactDivider} />
                                    <div className={styles.totalPrice}>
                                        <span className={styles.totalLabel}>Итого к доплате:</span>
                                        <span className={styles.totalValue}>
                                            {((offsetPrice * parseInt(offsetLevel)) / 100).toFixed(payWithMiles ? 0 : 2)} {currency}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Other Services Sections */}
                <h2 className={styles.subTitle}>Другие предложения</h2>
                <div className={styles.servicesGrid}>
                    <div className={styles.serviceItem}>
                        <img src="https://airastana.com/Portals/0/Images/Ancillaries/myupgrade-small.jpg" alt="Upgrade" />
                        <div className={styles.serviceInfo}>
                            <h4>MyUpgrade</h4>
                            <p>Повысьте класс обслуживания</p>
                        </div>
                    </div>
                    <div className={styles.serviceItem}>
                        <img src="https://airastana.com/Portals/0/Images/Ancillaries/stopover-small.jpg" alt="Stopover" />
                        <div className={styles.serviceInfo}>
                            <h4>MyStopover</h4>
                            <p>Пакет для остановки в отеле</p>
                        </div>
                    </div>
                    <div className={styles.serviceItem}>
                        <img src="https://airastana.com/Portals/0/Images/Ancillaries/lounge-small.jpg" alt="Lounge" />
                        <div className={styles.serviceInfo}>
                            <h4>Бизнес-зал</h4>
                            <p>Доступ в зал ожидания</p>
                        </div>
                    </div>
                </div>

                <div className={styles.actions}>
                    <Link href="/booking/summary" className="btn btn-gold btn-lg">ПРОДОЛЖИТЬ</Link>
                </div>
            </div>
        </div>
    );
}
