import { Link } from "react-router"
import { tests } from "../../data/tests"
import TestCard from "../../components/TestCard"
import styled from "@emotion/styled";

const Heading = styled.h1`
  margin: 0;
  padding: 0 0 28px;
  border-bottom: 1px solid #e6e8eb;
  color: #1672f7;
  font-size: 40px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 21px;
 
  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
  }
`;

export function TestsPage() {
  return (
    <div>
      <Heading>Тестирования</Heading>
      <Grid>
        {tests.map(t => (
            <TestCard test={t} key={t.id}></TestCard>
        ))}
      </Grid>
    
    </div>
    
    
  )
}