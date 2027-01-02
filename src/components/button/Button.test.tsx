import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './Button';

describe('Button', () => {
  it('押すとonClickが1回呼ばれる', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>遊ぶ</Button>);

    await user.click(screen.getByRole('button', { name: '遊ぶ' }));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('disabledのときは押してもonClickが呼ばれない', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <Button disabled onClick={handleClick}>
        保存する
      </Button>,
    );

    await user.click(screen.getByRole('button', { name: '保存する' }));

    expect(handleClick).not.toHaveBeenCalled();
  });

  it('typeを書かないとbuttonになる', () => {
    render(<Button>編集</Button>);

    expect(screen.getByRole('button', { name: '編集' })).toHaveAttribute('type', 'button');
  });

  it('typeにsubmitを渡すとsubmitになる', () => {
    render(<Button type="submit">ログイン</Button>);

    expect(screen.getByRole('button', { name: 'ログイン' })).toHaveAttribute('type', 'submit');
  });
});