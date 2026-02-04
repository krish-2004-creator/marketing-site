import styles from './Services.module.css';

const services = [
    {
        title: "SEO Optimization",
        description: "Boost your search rankings and drive organic traffic with our data-backed SEO strategies.",
        icon: "📈"
    },
    {
        title: "Content Marketing",
        description: "Engage your audience with compelling storytelling and value-driven content creation.",
        icon: "✍️"
    },
    {
        title: "Social Media Growth",
        description: "Build a loyal community and increase brand awareness across all major social platforms.",
        icon: "🌐"
    },
    {
        title: "PPC Advertising",
        description: "Maximize ROI with targeted paid campaigns that convert clicks into paying customers.",
        icon: "🎯"
    }
];

export default function Services() {
    return (
        <section id="services" className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Our Expertise</h2>
                    <p className={styles.subtitle}>Comprehensive marketing solutions for modern brands</p>
                </div>
                <div className={styles.grid}>
                    {services.map((service, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.icon}>{service.icon}</div>
                            <h3 className={styles.cardTitle}>{service.title}</h3>
                            <p className={styles.cardDesc}>{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
