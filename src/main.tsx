import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from '@/components/ui/sonner'
import { UnauthorizedRedirect } from '@/components/auth/UnauthorizedRedirect'
import ErrorBoundary from '@/components/features/ErrorBoundary'
import AppRoutes from '@/routes/index'
import { restoreAuthFromStorage } from '@/lib/auth'
import '@/theme/breakpoints'
import './theme/index.css'

restoreAuthFromStorage()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ErrorBoundary>
        <UnauthorizedRedirect />
        <AppRoutes />
        <Toaster />
      </ErrorBoundary>
    </BrowserRouter>
  </StrictMode>,
)