import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { UNAUTHORIZED_EVENT } from '@/lib/auth/constants'

export function UnauthorizedRedirect() {
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const handler = () => {
      if (location.pathname !== '/login') {
        navigate('/login', { replace: true })
      }
    }
    window.addEventListener(UNAUTHORIZED_EVENT, handler)
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, handler)
  }, [location.pathname, navigate])

  return null
}