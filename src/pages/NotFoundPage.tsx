import styled from "@emotion/styled"
import { HomeIcon } from "../icons/icons"
import { NavLink } from "react-router"

const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 70vh;
`

const Error = styled.h1`
    font-size: 80px;
    font-weight: 800;
    color: #0E73F6;
`

const Desc = styled.p`
    font-size: 28px;
    font-weight: 600;
`

const HomeBtn = styled.button`
    font-size: 14px;
    border-radius: 10px;
    border: none;
    background-color: #0E73F6;
    color: #ecf5ff;
    padding: 10px 25px;
    margin-top: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 5px;
    transition: 0.1s;

    &:hover {
        background-color: #1067db;
    }
`

export default function NotFoundPage() {
    return (
        <Container>
            <Error>404</Error>
            <Desc>Страница не найдена</Desc>
            <NavLink to="/">
                <HomeBtn><HomeIcon />На главную</HomeBtn>
            </NavLink>
        </Container>

    )
}
