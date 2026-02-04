import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.column}>
                    <h3>Nexus Marketing</h3>
                    <p>Elevating brands through data-driven strategies and premium digital experiences.</p>
                </div>
                <div className={styles.column}>
                    <h3>Company</h3>
                    <ul className={styles.linkList}>
                        <li><Link href="/">About Us</Link></li>
                        <li><Link href="/">Careers</Link></li>
                        <li><Link href="/">Privacy Policy</Link></li>
                    </ul>
                </div>
                <div className={styles.column}>
                    <h3>Connect</h3>
                    <ul className={styles.linkList}>
                        <li><a href="#">Twitter</a></li>
                        <li><a href="#">LinkedIn</a></li>
                        <li><a href="#">Instagram</a></li>
                    </ul>
                </div>
            </div>
            <div className={styles.copyright}>
                © {new Date().getFullYear()} Nexus Marketing. All rights reserved.
            </div>
        </footer>
    );
}
