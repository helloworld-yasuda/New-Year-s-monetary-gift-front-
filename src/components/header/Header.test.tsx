import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Header } from './Header';

describe('Header', () => {
  it('アプリ名が表示される', () => {
    render(<Header onLogout={vi.fn()} />);

    expect(screen.getByText('お年玉ルーレット')).toBeInTheDocument();
  });

  it('ログアウトを押すとonLogoutが1回呼ばれる', async () => {
    const user = userEvent.setup();
    const handleLogout = vi.fn();
    render(<Header onLogout={handleLogout} />);

    await user.click(screen.getByRole('button', { name: 'ログアウト' }));

    expect(handleLogout).toHaveBeenCalledTimes(1);
  });
});
