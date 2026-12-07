import { Outlet, useNavigate } from "react-router";
import styled from "@emotion/styled";
import { useAuth } from "../context/AuthContext";

const Shell = styled.div`
  min-height: 100vh;
  display: flex;
  background: #fafafa;
  
  @media (max-width: 600px) {
    flex-direction: column;
  }
`;
const Sidebar = styled.aside`
  width: 240px;
  flex-shrink: 0;
  min-height: 100vh;
  padding: 27px 16px;
  background: #ffffff;
  border-radius: 0 12px 12px 0;

  @media (max-width: 600px) {
    width: 100%;
    min-height: auto;
    border-radius: 0;
  }
`;
const Title = styled.div`
  margin-bottom: 22px;
  color: #1672f7;
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -1px;
`;
const Main = styled.main`
  flex: 1;
  min-width: 0;
  padding: 26px 36px;
`;

export default function AdminLayout() {
  const navigate = useNavigate()
  const { logout } = useAuth()

  function handleLogout() {
    logout()
    navigate('/login', {replace: true})
  }

  return (
    <Shell>
        <Sidebar>
            <Title>Панель администратора</Title>
            <p>скоро будет навигация</p>
            <button onClick={handleLogout}>Выход</button>
        </Sidebar>
        <Main>
            <Outlet />
        </Main>
    </Shell>
  )
}
