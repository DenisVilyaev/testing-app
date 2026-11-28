import { BrowserRouter, Route, Routes } from "react-router"
import Login from "./pages/Login"
import StudentLayout from "./components/StudentLayout"
import PageTitle from "./components/PageTitle"
import { ProfilePage, StatsPage, TestsPage } from "./pages/StudentPages"
import AdminLayout from "./components/AdminLayout"
import { AdminTests, AdminUsers } from "./pages/AdminPages"
import NotFoundPage from "./pages/NotFoundPage"
import TestPage from "./pages/TestPage"

function App() {

  return (
    <>
    {/* <PageTitle>Система тестирований</PageTitle> */}
    <BrowserRouter>
      <Routes>
        <Route index element={<Login />} />
        <Route path="login" element={<Login />} />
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
