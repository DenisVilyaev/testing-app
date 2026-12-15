import styled from "@emotion/styled";
import type { Question } from "../../types/tests"
import QuestionCard from "./QuestionCard"

const List = styled.div`
  display: grid;
  gap: 28px;
`;

interface QuestionListProps {
    questions: Question[]
}

export default function QuestionList({ questions }: QuestionListProps) {
  return (
    <List>
        {questions.map((q, index) => (
            <QuestionCard question={q} key={q.id} number={index + 1}/>
        ))}
    </List>
  )
}
