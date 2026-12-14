import { LogOut } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { clearAuth } from '@/lib/auth'
import { toast } from 'sonner'

export function UserMenu() {
  const navigate = useNavigate()

  const signOut = () => {
    clearAuth()
    toast.success('You have been signed out.')
    navigate('/', { replace: true })
  }

  return (
    <button
      type="button"
      className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-pad-16 py-pad-8 font-noto-sans text-body-sm-14 text-color-12 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      onClick={signOut}
      aria-label="Sign out"
    >
      <LogOut className="h-4 w-4" aria-hidden />
      Sign out
    </button>
  )
}