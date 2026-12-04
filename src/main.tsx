import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Importação do mantine para o sistema reconhecer ele completamente
import { MantineProvider } from '@mantine/core';

import './index.css'
import HomeScreenPortfolio from './pages/HomeScreenPortfolio/HomeScreenPortfolio.tsx'

createRoot(document.getElementById('root')!).render(
    <MantineProvider>
        <StrictMode>
            <HomeScreenPortfolio />
        </StrictMode>
    </MantineProvider >
)
