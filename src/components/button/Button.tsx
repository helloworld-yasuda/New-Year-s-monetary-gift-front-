import type { ComponentProps } from 'react';
import styles from './Button.module.css';

type ButtonProps = Omit<ComponentProps<'button'>, 'className'> & {
  variant?: 'primary' | 'accent' | 'outline' | 'outlineLight';
  size?: 'large' | 'medium' | 'small';
  fullWidth?: boolean;
};

export const Button = ({
  variant = 'primary',
  size = 'medium',
  fullWidth = false,
  type = 'button',
  ...props
}: ButtonProps) => {
  const classNames = [styles.button, styles[variant], styles[size]];
  if (fullWidth) {
    classNames.push(styles.fullWidth);
  }

  return <button {...props} type={type} className={classNames.join(' ')} />;
};