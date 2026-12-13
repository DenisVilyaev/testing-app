import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { css, Global } from '@emotion/react'
import { AuthProvider } from './context/AuthContext.tsx'
import ThemeProvider from './context/ThemeContext.tsx'
import { ThemeWrapper } from './components/ThemeWrapper.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Global
      styles={css`
        * {
          padding: 0;
          margin: 0;
          box-sizing: border-box;
        }

        body {
          font-family: Arial, sans-serif;
          color: #111318;
        }

        button,
        input {
          font: inherit;
        }
        button {
          cursor: pointer;
        }
        a {
          text-decoration: none;
        }
        ul,
        ol {
        list-style: none;
        }
      `}
    />
    <ThemeProvider>
      <AuthProvider>
        <ThemeWrapper>
          <App />
        </ThemeWrapper>
      </AuthProvider>
    </ThemeProvider>


  </StrictMode>,
)
