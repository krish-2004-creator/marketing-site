import Button from './Button';
import styles from './CallToAction.module.css';

export default function CallToAction() {
    return (
        <section id="contact" className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.title}>Ready to Scale Your Business?</h2>
                <p className={styles.description}>
                    Join hundreds of successful brands that trust Nexus Marketing to drive growth.
                </p>
                <div className={styles.actions}>
                    <Button href="/contact" variant="primary">Start Your Campaign</Button>
                    <Button href="#services" variant="outline">Learn More</Button>
                </div>
            </div>
        </section>
    );
}
