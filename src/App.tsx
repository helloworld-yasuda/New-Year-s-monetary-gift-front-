import { Header } from './components/header/Header';
import { Button } from './components/button/Button';

const row = { display: 'flex', gap: 8, padding: 24 };

const App = () => (
  <>
    <Header onLogout={() => alert('ログアウト')} />
    <div style={row}>
      <div style={{ width: 112 }}>
        <Button size="small" fullWidth>遊ぶ</Button>
      </div>
      <Button variant="outline" size="small">編集</Button>
      <Button variant="outline" size="small">履歴</Button>
    </div>

    <div style={{ width: 400, padding: 24 }}>
      <Button fullWidth>ログイン</Button>
    </div>

    <div style={{ width: 292, padding: 24, background: 'var(--color-surface)' }}>
      <Button fullWidth disabled>保存する</Button>
      <Button fullWidth>保存する</Button>
    </div>

    <div style={{ background: 'var(--color-primary)' }}>
      <div style={row}>
        <Button variant="accent">新しく作る</Button>
        <Button variant="accent" size="large">回す</Button>
      </div>
      <div style={{ ...row, width: 488 }}>
        <Button variant="outlineLight" size="large" fullWidth>もう一度回す</Button>
        <Button variant="accent" size="large" fullWidth>次の人</Button>
      </div>
      <div style={{ ...row, width: 488 }}>
        <Button variant="outlineLight" size="large" fullWidth>ホームに戻る</Button>
        <Button variant="accent" size="large" fullWidth>もう一度遊ぶ</Button>
      </div>
    </div>
  </>
);

export default App
