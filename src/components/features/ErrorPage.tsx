import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export default function ErrorPage() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-background px-4 text-center">
      <h1 className="text-2xl font-bold text-foreground">Page not found</h1>
      <p className="max-w-md text-sm text-muted-foreground">
        The page you are looking for does not exist or has moved.
      </p>
      <Button asChild variant="default">
        <Link to="/">Back to Home</Link>
      </Button>
    </div>
  )
}