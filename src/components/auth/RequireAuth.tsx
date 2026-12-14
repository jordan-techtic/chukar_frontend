import { useEffect, useState } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { isSessionValidated, validateSession } from '@/lib/auth'

type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated'

export function RequireAuth() {
  const location = useLocation()
  const [status, setStatus] = useState<AuthStatus>('loading')

  useEffect(() => {
    let cancelled = false
    void validateSession().then((ok) => {
      if (cancelled) return
      if (ok || isSessionValidated()) {
        setStatus('authenticated')
      } else {
        setStatus('unauthenticated')
      }
    })
    return () => {
      cancelled = true
    }
  }, [])

  if (status === 'loading') {
    return (
      <div
        className="flex min-h-[40vh] items-center justify-center font-onest text-body-sm-14 text-color-11"
        role="status"
        aria-live="polite"
      >
        Checking session…
      </div>
    )
  }

  if (status === 'unauthenticated') {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}