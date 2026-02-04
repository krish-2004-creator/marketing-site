import Link from 'next/link';
import styles from './blog.module.css';

const posts = [
    {
        id: 1,
        title: "10 Marketing Trends for 2026",
        excerpt: "Discover the emerging strategies that will define the digital landscape in the coming year.",
        date: "Feb 2, 2026"
    },
    {
        id: 2,
        title: "The Power of Data Analytics",
        excerpt: "How to leverage big data to make smarter decisions and drive higher ROI for your campaigns.",
        date: "Jan 28, 2026"
    },
    {
        id: 3,
        title: "Building a Brand that Lasts",
        excerpt: "Key principles for creating a resilient brand identity in a crowded marketplace.",
        date: "Jan 15, 2026"
    },
    {
        id: 4,
        title: "SEO vs PPC: Which is Right for You?",
        excerpt: "A comprehensive guide to choosing the best acquisition channel for your business goals.",
        date: "Jan 05, 2026"
    }
];

export default function Blog() {
    return (
        <main className={styles.section}>
            <div className={styles.container}>
                <h1 className={styles.title}>Latest Insights</h1>
                <div className={styles.grid}>
                    {posts.map((post) => (
                        <Link href={`/blog/${post.id}`} key={post.id} className={styles.card}>
                            <div className={styles.imagePlaceholder} />
                            <div className={styles.content}>
                                <span className={styles.date}>{post.date}</span>
                                <h2 className={styles.cardTitle}>{post.title}</h2>
                                <p className={styles.excerpt}>{post.excerpt}</p>
                                <span className={styles.readMore}>Read Article →</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </main>
    );
}
