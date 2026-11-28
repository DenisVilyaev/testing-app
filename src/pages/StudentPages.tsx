import { Link } from "react-router"

const tests = [
  {id: 1, name: "Математика", text: "описание математики"},
  {id: 2, name: "Литература", text: "описание литературы"},
  {id: 3, name: "Химия", text: "описание химии"},
]



export function TestsPage() {
  return (
    <div>
      <h1>Тестирования</h1>
      <ul>
        {tests.map(t => (
          <li key={t.id}>
            <Link to={`${t.id}`}>{t.name}</Link>
          </li>
        ))}
      </ul>
    
    </div>
    
    
  )
}

export function StatsPage() {
  return (
    <h1>Статистика</h1>
  )
}

export function ProfilePage() {
  return (
    <h1>Профиль</h1>
  )
}

