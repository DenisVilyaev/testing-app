import styled from "@emotion/styled";

const Title = styled.h1`
  margin: 0;
  color: #1672f7;
  font-size: 32px;
  font-weight: 700;
`;

interface PageTitleProps {
    children: string
}

export default function PageTitle({ children }: PageTitleProps) {
  return (
    <Title>{children}</Title>
  )
}
