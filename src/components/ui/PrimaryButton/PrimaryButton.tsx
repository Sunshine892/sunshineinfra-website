import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import styles from './PrimaryButton.module.css';

type PrimaryButtonProps = {
  children: ReactNode;
  to?: string;
  href?: string;
  variant?: 'primary' | 'secondary' | 'light';
  className?: string;
  target?: string;
  rel?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

function PrimaryButton({
  children,
  to,
  href,
  variant = 'primary',
  className = '',
  target,
  rel,
  type = 'button',
  ...buttonProps
}: PrimaryButtonProps) {
  const buttonClassName = `${styles.button} ${styles[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={buttonClassName}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={buttonClassName}
        target={target || '_blank'}
        rel={rel || 'noreferrer'}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={buttonClassName} {...buttonProps}>
      {children}
    </button>
  );
}

export default PrimaryButton;
