import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Importação do mantine para o sistema reconhecer ele completamente
import { createTheme, MantineProvider } from '@mantine/core';

import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
    <MantineProvider>
        <StrictMode>
            <App />
        </StrictMode>
    </MantineProvider >
)
