import Link from 'next/link';
import styles from './Button.module.css';

interface ButtonProps {
    href?: string;
    onClick?: () => void;
    variant?: 'primary' | 'secondary' | 'outline';
    children: React.ReactNode;
    className?: string;
}

export default function Button({ href, onClick, variant = 'primary', children, className = '' }: ButtonProps) {
    const combinedClassName = `${styles.button} ${styles[variant]} ${className}`;

    if (href) {
        return (
            <Link href={href} className={combinedClassName}>
                {children}
            </Link>
        );
    }

    return (
        <button onClick={onClick} className={combinedClassName}>
            {children}
        </button>
    );
}
