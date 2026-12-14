import { Link } from 'react-router-dom'

export default function ErrorPage() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-gap-16 bg-color-30 px-pad-16 text-center">
      <h1 className="font-onest text-body-20 text-color-12">Page not found</h1>
      <p className="max-w-md font-noto-sans text-body-sm-14 text-color-11">
        The page you are looking for does not exist or has moved.
      </p>
      <Link
        to="/"
        className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-pad-16 font-noto-sans text-body-sm-14 text-primary-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        Back to Home
      </Link>
    </div>
  )
}