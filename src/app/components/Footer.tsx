import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <div className={styles.brand}>
                    <svg width="120" height="28" viewBox="0 0 140 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16 4L4 28h6l2.5-5h15l2.5 5h6L20 4h-4zm2 6l5.5 11h-11L18 10z" fill="#fff" />
                        <text x="38" y="22" fontFamily="Outfit, sans-serif" fontSize="14" fontWeight="700" fill="#ffffff">air astana</text>
                    </svg>
                </div>
                <nav className={styles.links}>
                    <Link href="#">Правила и условия</Link>
                    <Link href="#">Политика по защите личной информации</Link>
                    <Link href="#">Политика по использованию файлов cookie</Link>
                    <Link href="#">Настройки файлов cookie</Link>
                </nav>
                <p className={styles.copyright}>
                    © 2026 АО «Эйр Астана». Все права защищены.
                </p>
            </div>
        </footer>
    );
}
