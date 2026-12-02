import { BrowserRouter, Route, Routes } from "react-router"
import LoginPage from "./pages/LoginPage"
import StudentLayout from "./components/StudentLayout"
import PageTitle from "./components/PageTitle"
import { ProfilePage, StatsPage, TestsPage } from "./pages/StudentPages"
import AdminLayout from "./components/AdminLayout"
import { AdminTests, AdminUsers } from "./pages/AdminPages"
import NotFoundPage from "./pages/NotFoundPage"
import TestPage from "./pages/TestPage"
import { useState } from "react"
import type { roleType } from "./types"


function App() {
  const [role, setRole] = useState<roleType | null>(getSavedRole)

  const STORAGE_KEY = 'testing-system-role'

  function getSavedRole() {
    const savedRole = localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY)
    return savedRole ? savedRole as roleType : null
    // спорный as roleType
    
  }

  function login(newRole: roleType, remember: boolean) {
    localStorage.removeItem(STORAGE_KEY)
    sessionStorage.removeItem(STORAGE_KEY)
    const storage = remember ? localStorage : sessionStorage
    storage.setItem(STORAGE_KEY, newRole)
    setRole(newRole)
  }

  function logout() {
    localStorage.removeItem(STORAGE_KEY)
    sessionStorage.removeItem(STORAGE_KEY)
    setRole(null)
  }


  return (
    <>
      {/* <PageTitle>Система тестирований</PageTitle> */}
      <BrowserRouter>
        <Routes>
          <Route index element={<LoginPage role={role} login={login} />} />
          <Route path="login" element={<LoginPage role={role} login={login}/>} />
          <Route path="*" element={<NotFoundPage />} />

          <Route path="student" element={<StudentLayout />}>
            <Route path="tests" element={<TestsPage />} />
            <Route path="tests/:testId" element={<TestPage />} />
            <Route path="stats" element={<StatsPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>

          <Route path="admin" element={<AdminLayout />}>
            <Route path="tests" element={<AdminTests />} />
            <Route path="users" element={<AdminUsers />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>

  )
}

export default App
