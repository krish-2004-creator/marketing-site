import Button from './Button';
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.content}>
                <h1 className={styles.title}>
                    Transform Your Brand with <span className={styles.highlight}>Data-Driven Marketing</span>
                </h1>
                <p className={styles.description}>
                    We help ambitious businesses scale through precision targeting, compelling content, and advanced analytics.
                </p>
                <div className={styles.actions}>
                    <Button href="#contact" variant="primary">Get Started</Button>
                    <Button href="#services" variant="secondary">View Services</Button>
                </div>
            </div>
        </section>
    );
}
