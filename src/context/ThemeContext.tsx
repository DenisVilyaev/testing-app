import { createContext, useContext, useState, type ReactNode } from 'react'
import type { ThemeType } from '../types/contexts'

type ThemeContextProps = {
    theme: ThemeType
    toggleTheme: () => void
}

type ThemeProviderProps = {
    children: ReactNode
} 

const ThemeContext = createContext<ThemeContextProps>({
    theme: 'light',
    toggleTheme: () => {}
})

const STORAGE_KEY = 'testing-system-theme'

function getSavedTheme() {
        const savedTheme = localStorage.getItem(STORAGE_KEY)
        return savedTheme ? savedTheme as ThemeType : 'light'
}




export default function ThemeProvider({children}: ThemeProviderProps) {
    const [theme, setTheme] = useState<ThemeType>(getSavedTheme)

    function toggleTheme() {
        const newTheme = theme === 'light' ? 'dark' : 'light'
        setTheme(newTheme)
        localStorage.setItem(STORAGE_KEY, newTheme)
    }

  return (
    <ThemeContext.Provider value={{theme, toggleTheme}}>
        {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
    const context = useContext(ThemeContext)
    if (!context) throw new Error('useTheme должен использоваться внутри ThemeProvider');
    return context 
}
