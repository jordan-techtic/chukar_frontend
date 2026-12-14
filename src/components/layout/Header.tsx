import { CalendarDays } from 'lucide-react'
import { UserMenu } from '@/components/layout/UserMenu'

export function Header() {
  return (
    <header className="flex flex-row items-center justify-between border-b border-border bg-background px-padding-24 py-padding-16">
      <div className="flex items-center gap-gap-8">
        <CalendarDays className="h-5 w-5 text-accent" aria-hidden />
        <span className="font-onest text-body-34 text-color-12">Chukar</span>
      </div>
      <UserMenu />
    </header>
  )
}