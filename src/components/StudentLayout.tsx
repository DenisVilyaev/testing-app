import { NavLink, Outlet, useNavigate } from "react-router"
import styled from "@emotion/styled";
import { Icon, LogoIcon } from "../icons/icons.tsx"
import { useAuth } from "../context/AuthContext.tsx";
import { useTheme } from "../context/ThemeContext.tsx";
import type { ThemeType } from "../types/contexts.ts";

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  background: var(--bg);
  
  @media (max-width: 600px) {
    flex-direction: column;
  }
`;
const Sidebar = styled.aside`
  width: 240px;
  flex-shrink: 0;
  min-height: 100vh;
  padding: 27px 16px;
  background: var(--surface);
  border-radius: 0 12px 12px 0;

  @media (max-width: 600px) {
    width: 100%;
    min-height: auto;
    border-radius: 0;
  }
`;

const RoutesContainer = styled.nav`
display: flex;
flex-direction: column;
margin-top: 22px;
gap: 10px;
`

const StyledNavLink = styled(NavLink)`
  height: 44px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 12px;
  border-radius: 10px;
  color: var(--text);
  text-decoration: none;
  font-size: 14px;
  transition: 0.05s;

  &.active {
    background: var(--textBg);
    color: var(--activeText);
  }
  &:focus-visible {
    outline: 2px solid #1672f7;
  }

  &:hover {
    color: var(--activeText);
  }
`;


const Main = styled.main`
  flex: 1;
  min-width: 0;
  padding: 26px 36px;
`;

export default function StudentLayout() {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const { toggleTheme, theme } = useTheme()

  function handleLogout() {
    logout()
    navigate('/login', {replace: true})
  }

  return (
    <Container>
      <Sidebar>
        <LogoIcon color={theme === 'light' ? '#006fff' : '#006fff'} />
        <RoutesContainer>
          <StyledNavLink to="tests"
            className={({ isActive }) =>
              isActive ? "nav-link-active" : "nav-link"
            }>
             <Icon name="tests" />
            Тестирования
          </StyledNavLink>

          <StyledNavLink to="stats"
            className={({ isActive }) =>
              isActive ? "nav-link-active" : "nav-link"
            }>
            <Icon name="statistics" />
            Статистика
          </StyledNavLink>

          <StyledNavLink to="profile"
            className={({ isActive }) =>
              isActive ? "nav-link-active" : "nav-link"
            }>
            <Icon name="profile" />
            Профиль
          </StyledNavLink>
        </RoutesContainer>

        <button onClick={handleLogout}>Выйти</button>
        <button onClick={toggleTheme}>{theme === 'light' ? 'светлая' : 'темная'}</button>

      </Sidebar>
      <Main>
        <Outlet />
      </Main>
    </Container>

  )
}
