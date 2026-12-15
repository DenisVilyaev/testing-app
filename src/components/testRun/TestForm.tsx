import styled from "@emotion/styled";
import type { Question } from "../../types/tests";
import QuestionList from "./QuestionList";

interface TestFormProps {
    questions: Question[]
}

const Form = styled.div`
  max-width: 930px;
`;

export function TestForm({questions}: TestFormProps) {

    return (
        <Form>
            <QuestionList questions={questions} />
        </Form>
    )
}