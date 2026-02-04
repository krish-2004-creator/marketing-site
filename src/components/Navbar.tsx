import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
    return (
        <nav className={styles.navbar}>
            <Link href="/" className={styles.logo}>
                Nexus Marketing
            </Link>
            <div className={styles.links}>
                <Link href="/" className={styles.link}>
                    Home
                </Link>
                <Link href="/blog" className={styles.link}>
                    Blog
                </Link>
                <Link href="#contact" className={styles.link}>
                    Contact
                </Link>
            </div>
            <button className={styles.mobileMenuBtn} aria-label="Menu">
                ☰
            </button>
        </nav>
    );
}
