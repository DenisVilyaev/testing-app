import { Link } from "react-router"
import styled from "@emotion/styled"
import { ReturnIcon } from "../../icons/icons"

const Header = styled.header`
  padding: 0 0 26px;
  margin-bottom: 24px;
  border-bottom: 1px solid var(--border);

  h1 {
    margin: 0;
    color: var(--accentText);
    font-size: clamp(26px, 3vw, 40px);
    line-height: 1.2;
    overflow-wrap: anywhere;
  }

  p {
    max-width: 1050px;
    margin: 22px 0 0;
    line-height: 1.7;
    color: var(--text);
  }
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding-right: 100px;

  @media (max-width: 600px) {
    padding-right: 0;
  }
`;

const StyledLink = styled(Link)`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 11px 14px 11px 15px;
    background-color: var(--buttonBg);
    border-radius: 10px;
`

interface TestHeaderProps {
    title: string
    description: string
}

export default function TestHeader({title, description}: TestHeaderProps) {
    return (
        <Header>
            <TitleRow>
                <StyledLink to="../tests"><ReturnIcon /></StyledLink>
                <h1>{title}</h1>
            </TitleRow>
            <p>{description}</p>
        </Header>
    )
}
