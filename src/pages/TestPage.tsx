import { Link, useNavigate, useParams } from "react-router"
import { ReturnIcon } from "../icons/icons"
import styled from "@emotion/styled"
import type { testType } from "../types/tests"

const StyledLink = styled(Link)`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 11px 14px 11px 15px;
    background-color: #F4F9FF;
    border-radius: 10px;
`

const PageTitle = styled.h2`
    display: flex;
    gap: 10px;
    color: #0E73F6;
    font-weight: 700;
    font-size: 36px;
`

export default function TestPage() {
    const params = useParams()
    const navigate = useNavigate()

    function handleFinishTest() {
        navigate('result', { replace: true})
    }

    return (
        <section>
            <PageTitle>
                <StyledLink to="../tests"><ReturnIcon /></StyledLink>
                Тестирование №{params.testId}
                <button onClick={handleFinishTest}>завершить</button>
            </PageTitle>
        </section>

    )
}
