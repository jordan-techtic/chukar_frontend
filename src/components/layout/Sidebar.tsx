import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/utils'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'block rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
    isActive ? 'bg-primary text-primary-foreground' : 'text-foreground hover:bg-muted',
  )

export function Sidebar() {
  return (
    <nav aria-label="Primary" className="w-full shrink-0 border-b border-border bg-surface p-4 lg:w-60 lg:border-b-0 lg:border-r">
      <ul className="flex flex-row gap-2 lg:flex-col">
        <li>
          <NavLink to="/" className={navLinkClass} end>
            Home
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}