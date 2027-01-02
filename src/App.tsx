import { Header } from './components/header/Header';
import { TextField } from './components/textField/TextField';

const App = () => (
  <>
    <Header onLogout={() => alert('ログアウト')} />
    <div style={{ width: 400, padding: 24 }}>
      <TextField label="メールアドレス" type="email" placeholder="sample@example.com" />
      <TextField label="パスワード" type="password" error="8文字以上で入力してください" />
    </div>
  </>
);

export default App
