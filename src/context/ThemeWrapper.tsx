import styled from "@emotion/styled";
import type { ThemeType } from "../types/contexts";
import type { ReactNode } from "react";
import { useTheme } from "../context/ThemeContext";

const Wrapper = styled.div<{themeProp: ThemeType}>`
--bg: ${({ themeProp }) =>(themeProp === 'light' ? '#fafafa' : '#1c1c1f')};
--surface: ${({ themeProp }) =>(themeProp === 'light' ? '#ffffff' : '#18181B')};
--border: ${({ themeProp }) =>(themeProp === 'light' ? '#dce1e5' : '#2a2a2f')};
--softBg: ${({ themeProp }) =>(themeProp === 'light' ? '#E8F5FF' : '#192027')};
--text: ${({ themeProp }) =>(themeProp === 'light' ? '#09090B' : '#F4F4F5')};
--ribbonSpan: ${({ themeProp }) =>(themeProp === 'light' ? '#a3cfff' : '#2c455e')};
--buttonBg: ${({ themeProp }) =>(themeProp === 'light' ? '#F4F9FF' : '#0e73f60a')};
--accentText: #0E73F6;
--tagBorder: #0E73F64D;
--: ${({ themeProp }) =>(themeProp === 'light' ? '#006fff' : '#4b9cff')};
--: ${({ themeProp }) =>(themeProp === 'light' ? '#006fff' : '#4b9cff')};
--: ${({ themeProp }) =>(themeProp === 'light' ? '#006fff' : '#4b9cff')};
`

export function ThemeWrapper({children}: {children: ReactNode}) {
    const { theme } = useTheme()
    return (
        <Wrapper themeProp={theme}>
            {children}
        </Wrapper>
    )
}

