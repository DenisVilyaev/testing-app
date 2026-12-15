import styled from "@emotion/styled";
import type { Question } from "../../types/tests"

const Card = styled.section`
  min-width: 0;
  padding: 18px;
  border: 1px solid var(--border);
  border-radius: 13px;
  background: var(--surface);
  box-shadow: 0 1px 2px #11131806;
  
  @media (max-width: 600px) {
  padding: 14px;

  h2 {
    font-size: 18px;
  }
}

  h2 {
    margin: 25px 0 14px;
    font-size: 21px;
    line-height: 1.4;
    overflow-wrap: anywhere;
    color: var(--text);
  }
`;

const Meta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;

  span {
    padding: 10px 14px;
    border: 1px solid var(--border);
    border-radius: 6px;
    background: var(--bg);
    color: var(--text);
    font-size: 14px;
  }

  span:first-of-type {
    margin-right: auto;
  }
`;

const Description = styled.p`
  margin: 0 0 22px;
  line-height: 1.6;
  overflow-wrap: anywhere;
`;

interface QuestionCardProps {
    question: Question
    number: number
}

export default function QuestionCard({ question, number }: QuestionCardProps) {
    const label = {
        single: 'Один вариант',
        multiple: 'Несколько вариантов',
        text: 'Свой ответ',
    }
    
  return (
    <Card>
        <Meta>
            <span>№{number}</span>
            <span>{label[question.type]}</span>
            <span>{question.points} баллов</span>
        </Meta>
        <h2>{question.title}</h2>

        {question.description && (
            <Description>{question.description}</Description>
        )}
        
    </Card>
  )
}
