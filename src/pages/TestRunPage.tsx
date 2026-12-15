import { Link, useNavigate, useParams } from "react-router"
import TestHeader from "../components/testRun/TestHeader"
import { testRuns } from "../data/Questions"
import { TestForm } from "../components/testRun/TestForm"

export default function TestPage() {
    const { testId } = useParams()
    const navigate = useNavigate()

        const test = testRuns.find((test) => test.id === Number(testId))
    
    function handleFinishTest() {
        navigate('result', { replace: true})
    }

    if (!test) return (
        <>
        <h2>Тестирование не найдено</h2>
        <Link to="/student/tests">к тестированиям</Link>
        </>
        
    )

    return (
        <>
            <TestHeader title={test.title} description={test.description} />
                <TestForm questions={test.questions} />
        </>
    )
}
