import styles from './Header.module.css';

type HeaderProps = {
  onLogout: () => void;
};

export const Header = ({ onLogout }: HeaderProps) => {
  return (
    <header className={styles.header}>
      <p className={styles.title}>お年玉ルーレット</p>
      <button type="button" className={styles.logout} onClick={onLogout}>
        ログアウト
      </button>
    </header>
  );
};