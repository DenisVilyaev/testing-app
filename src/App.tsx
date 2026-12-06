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
import { ProtectedRoute } from "./components/ProtectedRoute"
import ResultPage from "./pages/ResultPage"


function App() {
  const isChecking = false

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
          <Route
            element={
              <ProtectedRoute isChecking={isChecking} role={role} allowedRole='student' />
            }>
            <Route path="student" element={<StudentLayout logout={logout}/>}>
              <Route path="tests" element={<TestsPage />} />
              <Route path="tests/:testId" element={<TestPage />} />
              <Route path="stats" element={<StatsPage />} />
              <Route path="profile" element={<ProfilePage />} />
              <Route path="tests/:testId/result" element={<ResultPage />} />
            </Route>
          </Route>

          <Route
            element={
              <ProtectedRoute isChecking={isChecking} role={role} allowedRole='admin' />
            }>
            <Route path="admin" element={<AdminLayout logout={logout}/>}>
              <Route path="tests" element={<AdminTests />} />
              <Route path="users" element={<AdminUsers />} />
            </Route>
          </Route>

          <Route index element={<LoginPage role={role} login={login} />} />
          <Route path="login" element={<LoginPage role={role} login={login} />} />
          <Route path="*" element={<NotFoundPage />} />


        </Routes>
      </BrowserRouter>
    </>

  )
}

export default App
