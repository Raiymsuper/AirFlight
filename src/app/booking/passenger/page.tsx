'use client';

import { useState } from 'react';
import BookingStepper from '@/app/components/BookingStepper';
import Link from 'next/link';
import styles from './page.module.css';

export default function PassengerInfo() {
    const [formData, setFormData] = useState({
        lastName: '',
        firstName: '',
        dob: '',
        gender: 'M',
        citizenship: 'Казахстан',
        docType: 'Passport',
        docNumber: '',
        docExpiry: '',
        nomadNumber: '',
        email: '',
        phone: ''
    });

    return (
        <div className={styles.page}>
            <BookingStepper currentStep={2} />

            <div className="container">
                <div className={styles.content}>
                    {/* Nomad Banner */}
                    <div className={styles.nomadBanner}>
                        <div className={styles.nomadText}>
                            <h2>Nomad Club</h2>
                            <p>Войдите в свой профиль, чтобы быстрее заполнить данные и накопить баллы.</p>
                            <button className="btn btn-outline">ВОЙТИ</button>
                        </div>
                        <div className={styles.nomadImg}>
                            <img src="https://airastana.com/Portals/0/Images/NomadClub/nomad-club-logo.png" alt="Nomad Club" />
                        </div>
                    </div>

                    <div className={styles.formCard}>
                        <h1 className={styles.title}>Информация о пассажире</h1>

                        <div className={styles.passengerHeader}>
                            <span className={styles.passIndex}>Пассажир 1</span>
                            <span className={styles.passType}>Взрослый</span>
                        </div>

                        <div className={styles.grid}>
                            <div className={styles.field}>
                                <label>Фамилия (как в паспорте)</label>
                                <input
                                    type="text"
                                    placeholder="LAST NAME"
                                    className={styles.input}
                                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value.toUpperCase() })}
                                />
                            </div>
                            <div className={styles.field}>
                                <label>Имя (как в паспорте)</label>
                                <input
                                    type="text"
                                    placeholder="FIRST NAME"
                                    className={styles.input}
                                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value.toUpperCase() })}
                                />
                            </div>

                            <div className={styles.field}>
                                <label>Дата рождения</label>
                                <input type="date" className={styles.input} />
                            </div>

                            <div className={styles.field}>
                                <label>Пол</label>
                                <div className={styles.radioGroup}>
                                    <label className={styles.radio}>
                                        <input type="radio" name="gender" defaultChecked /> Мужской
                                    </label>
                                    <label className={styles.radio}>
                                        <input type="radio" name="gender" /> Женский
                                    </label>
                                </div>
                            </div>

                            <div className={styles.field}>
                                <label>Гражданство</label>
                                <select className={styles.input}>
                                    <option>Казахстан</option>
                                    <option>Великобритания</option>
                                    <option>США</option>
                                </select>
                            </div>

                            <div className={styles.field}>
                                <label>Программа лояльности</label>
                                <select className={styles.input}>
                                    <option>Nomad Club</option>
                                    <option>Lufthansa Miles & More</option>
                                </select>
                            </div>

                            <div className={styles.field}>
                                <label>Номер Nomad Club</label>
                                <input type="text" placeholder="123456789" className={styles.input} />
                            </div>
                        </div>

                        <h2 className={styles.sectionTitle}>Контактная информация</h2>
                        <div className={styles.grid}>
                            <div className={styles.field}>
                                <label>Адрес электронной почты</label>
                                <input type="email" placeholder="example@mail.com" className={styles.input} />
                            </div>
                            <div className={styles.field}>
                                <label>Номер телефона</label>
                                <div className={styles.phoneInput}>
                                    <span className={styles.prefix}>+7</span>
                                    <input type="tel" placeholder="707 123 4567" className={styles.input} />
                                </div>
                            </div>
                        </div>

                        <div className={styles.optIn}>
                            <label className={styles.checkbox}>
                                <input type="checkbox" defaultChecked />
                                <span>Я хочу получать спецпредложения и новости Air Astana</span>
                            </label>
                        </div>

                        <div className={styles.actions}>
                            <Link href="/booking/services" className="btn btn-gold btn-lg">ПРОДОЛЖИТЬ</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
