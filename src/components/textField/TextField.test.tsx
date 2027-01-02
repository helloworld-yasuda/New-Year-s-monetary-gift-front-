import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TextField } from './TextField';

describe('TextField', () => {
  it('ラベルを押すと入力欄が選ばれる', async () => {
    const user = userEvent.setup();
    render(<TextField label="メールアドレス" />);

    await user.click(screen.getByText('メールアドレス'));

    expect(screen.getByLabelText('メールアドレス')).toHaveFocus();
  });

  it('文字を入力するとonChangeが呼ばれる', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<TextField label="メールアドレス" onChange={handleChange} />);

    await user.type(screen.getByLabelText('メールアドレス'), 'abc');

    expect(handleChange).toHaveBeenCalledTimes(3);
  });

  it('errorを渡すとエラー文が表示される', () => {
    render(<TextField label="パスワード" error="8文字以上で入力してください" />);

    expect(screen.getByText('8文字以上で入力してください')).toBeInTheDocument();
    expect(screen.getByLabelText('パスワード')).toBeInvalid();
  });

  it('errorを渡さないとエラーの状態にならない', () => {
    render(<TextField label="パスワード" />);

    expect(screen.getByLabelText('パスワード')).toBeValid();
  });
});