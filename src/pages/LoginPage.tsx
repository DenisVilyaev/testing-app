import { useState } from "react";
import type { roleType } from "../types";

interface LoginPageProps {
  role: roleType | null,
  login: (newRole: roleType, remember: boolean) => void,
}

export default function LoginPage({ role, login }: LoginPageProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');



  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    let nextRole: roleType
    if (username === 'student' && password === '123456') nextRole = 'student'
    else if (username === 'admin' && password === '654321') nextRole = 'admin'
    else {
      setError("неверный логин или пароль")
      return
    }
console.log(nextRole, error)
    setError('');
    login(nextRole, remember)

    setUsername('')
    setPassword('')
    setRemember(true)
    setError('')
  }


  return (
    <main>
      <h1>Добро пожаловать!</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Логин" onChange={e => setUsername(e.target.value)} value={username} required/>
        <input type="password" placeholder="Пароль" onChange={e => setPassword(e.target.value)} value={password} required/>

        <input type="checkbox" id="remember-me" onChange={e => setRemember(Boolean(e.target.value))}/>
        <label htmlFor="remember-me">Запомнить меня</label>

        {error && <p>{error}</p>}

        <button type="submit">Войти</button>
      </form>
    </main>
  )
}
