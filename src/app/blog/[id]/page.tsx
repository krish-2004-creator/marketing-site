import Link from 'next/link';
import styles from './post.module.css';

// This is a dummy data source. In a real app, this would be a database or CMS fetch.
const getPost = (id: string) => {
    return {
        id,
        title: "10 Marketing Trends for 2026",
        date: "Feb 2, 2026",
        content: (
            <>
                <p>
                    The digital marketing landscape is shifting rapidly. As we move further into 2026, brands must adapt to new technologies and changing consumer behaviors to stay competitive.
                </p>
                <h2>1. AI-Driven Personalization</h2>
                <p>
                    Artificial Intelligence is no longer a novelty; it's a necessity. Hyper-personalization at scale is the new standard, with AI algorithms predicting user intent and delivering content that resonates on a deeper level.
                </p>
                <h2>2. Privacy-First Strategies</h2>
                <p>
                    With stricter regulations and the crumbling of third-party cookies, innovative data collection methods like zero-party data strategies are becoming crucial for building trust and maintaining compliance.
                </p>
                <p>
                    Stay tuned as we explore more of these trends in our upcoming series of in-depth guides.
                </p>
            </>
        )
    };
};

export default async function BlogPost(props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    const post = getPost(params.id);

    return (
        <article className={styles.article}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <span className={styles.date}>{post.date}</span>
                    <h1 className={styles.title}>{post.title}</h1>
                </div>
                <div className={styles.imagePlaceholder} />
                <div className={styles.content}>
                    {post.content}
                </div>
                <Link href="/blog" className={styles.backLink}>
                    ← Back to Insights
                </Link>
            </div>
        </article>
    );
}
