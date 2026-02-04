import styles from './Testimonials.module.css';

const testimonials = [
    {
        quote: "Nexus Marketing transformed our online presence. Our leads decreased by 50% in the first month alone!",
        author: "Sarah J.",
        role: "CEO, TechStart",
    },
    {
        quote: "The team is incredible. They understood our brand voice perfectly and delivered campaigns that actually convert.",
        author: "Michael R.",
        role: "Marketing Director, GrowthCo",
    },
    {
        quote: "Professional, data-driven, and creative. The best marketing agency we've worked with.",
        author: "Emily T.",
        role: "Founder, EcoLife",
    }
];

export default function Testimonials() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.title}>What Our Clients Say</h2>
                <div className={styles.grid}>
                    {testimonials.map((item, index) => (
                        <div key={index} className={styles.card}>
                            <p className={styles.quote}>"{item.quote}"</p>
                            <div className={styles.author}>
                                <div className={styles.avatar}></div>
                                <div className={styles.info}>
                                    <h4>{item.author}</h4>
                                    <p>{item.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
