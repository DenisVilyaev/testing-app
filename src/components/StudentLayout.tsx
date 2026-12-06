import { NavLink, Outlet, useNavigate } from "react-router"
import styled from "@emotion/styled";
import { Icon, LogoIcon } from "../icons/icons.tsx"

const Container = styled.div`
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
  color: #111318;
  text-decoration: none;
  font-size: 14px;
  transition: 0.05s;

  &.active {
    background: #e7f4ff;
    color: #006fff;
  }
  &:focus-visible {
    outline: 2px solid #1672f7;
  }

  &:hover {
    color: #006fff;
  }
`;


const Main = styled.main`
  flex: 1;
  min-width: 0;
  padding: 26px 36px;
`;

interface StudentLayoutProps {
  logout: () => void
}
export default function StudentLayout({ logout }: StudentLayoutProps) {
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login', {replace: true})
  }

  return (
    <Container>
      <Sidebar>
        <LogoIcon />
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
        
      </Sidebar>
      <Main>
        <Outlet />
      </Main>
    </Container>

  )
}
