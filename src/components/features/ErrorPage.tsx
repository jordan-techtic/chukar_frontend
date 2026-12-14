import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export default function ErrorPage() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-gap-16 bg-color-30 px-pad-16 text-center">
      <h1 className="font-onest text-body-20 text-color-12">Page not found</h1>
      <p className="max-w-md font-noto-sans text-body-sm-14 text-color-11">
        The page you are looking for does not exist or has moved.
      </p>
      <Button asChild variant="default">
        <Link to="/">Back to Home</Link>
      </Button>
    </div>
  )
}