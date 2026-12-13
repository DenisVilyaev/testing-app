import styled from "@emotion/styled";
import type { ThemeType } from "../types/contexts";
import type { ReactNode } from "react";
import { useTheme } from "../context/ThemeContext";

const Wrapper = styled.div<{themeProp: ThemeType}>`
--bg: ${({ themeProp }) =>(themeProp === 'light' ? '#fafafa' : '#1F1F23')};
--surface: ${({ themeProp }) =>(themeProp === 'light' ? '#ffffff' : '#18181B')};
--surfaceBorder: ${({ themeProp }) =>(themeProp === 'light' ? '#dce1e5' : '#2a2a2f')};
--textBg: ${({ themeProp }) =>(themeProp === 'light' ? '#E8F5FF' : '#192027')};
--text: ${({ themeProp }) =>(themeProp === 'light' ? '#111318' : '#F4F4F5')};
--activeText: ${({ themeProp }) =>(themeProp === 'light' ? '#0E73F6' : '#0E73F6')};
--tagBorder: ${({ themeProp }) =>(themeProp === 'light' ? '#0E73F64D' : '#0E73F64D')};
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

