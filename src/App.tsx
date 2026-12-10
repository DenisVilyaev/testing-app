import { BrowserRouter, Route, Routes } from "react-router"
import LoginPage from "./pages/LoginPage"
import StudentLayout from "./components/StudentLayout"
import PageTitle from "./components/PageTitle"
import { ProfilePage, StatsPage } from "./pages/StudentPages"
import AdminLayout from "./components/AdminLayout"
import { AdminTests, AdminUsers } from "./pages/AdminPages"
import NotFoundPage from "./pages/NotFoundPage"
import TestPage from "./pages/TestPage"
import { ProtectedRoute } from "./components/ProtectedRoute"
import ResultPage from "./pages/ResultPage"
import { TestsPage } from "./pages/StudentPages/TestsPage"


function App() {
  const isChecking = false
  return (
    <>
      {/* <PageTitle>Система тестирований</PageTitle> */}
      <BrowserRouter>
        <Routes>
          <Route
            element={
              <ProtectedRoute isChecking={isChecking} allowedRole='student' />
            }>
            <Route path="student" element={<StudentLayout/>}>
              <Route path="tests" element={<TestsPage />} />
              <Route path="tests/:testId" element={<TestPage />} />
              <Route path="stats" element={<StatsPage />} />
              <Route path="profile" element={<ProfilePage />} />
              <Route path="tests/:testId/result" element={<ResultPage />} />
            </Route>
          </Route>

          <Route
            element={
              <ProtectedRoute isChecking={isChecking} allowedRole='admin' />
            }>
            <Route path="admin" element={<AdminLayout/>}>
              <Route path="tests" element={<AdminTests />} />
              <Route path="users" element={<AdminUsers />} />
            </Route>
          </Route>

          <Route index element={<LoginPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="*" element={<NotFoundPage />} />


        </Routes>
      </BrowserRouter>
    </>

  )
}

export default App
