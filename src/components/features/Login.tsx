import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { PasswordInput } from '@/components/shared/PasswordInput'
import { cn } from '@/lib/utils'
import { getApiErrorMessage } from '@/lib/api/errors'
import { login } from '@/lib/auth'
import { toast } from 'sonner'

/** Login-only field chrome — dark Figma fill; do not change global Input. */
const loginFieldClassName = cn(
  'h-[48px] rounded-10 border-border bg-color-19 text-color-16 shadow-none',
  'font-onest text-body-sm-38 placeholder:text-color-10',
  'focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-0',
)

/** Tan CTA with dark label — overrides default primary (white) button text. */
const loginSubmitClassName = cn(
  'mt-gap-8 h-[48px] w-full rounded-100 bg-color-17 text-color-12',
  'font-onest text-body-sm-16 hover:opacity-90 active:opacity-95',
  'focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background',
)

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setSubmitting(true)
    try {
      await login({ email, password })
      toast.success('Signed in successfully.')
      navigate('/', { replace: true })
    } catch (err) {
      toast.error(getApiErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,1fr)_420px]">
      <div
        className="relative hidden overflow-hidden bg-background lg:block"
        aria-hidden
      >
        <div className="absolute inset-0 bg-gradient-brand opacity-[0.42]" />
        <div className="absolute inset-0 bg-background/55" />
      </div>

      <div className="relative flex min-h-dvh flex-col justify-center bg-background px-padding-24 py-padding-20">
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-brand opacity-25 lg:hidden"
          aria-hidden
        />
        <div className="relative mx-auto w-full max-w-[340px]">
          <header className="mb-gap-24 flex flex-col gap-gap-8">
            <h1 className="font-onest text-body-34 text-color-12">Sign In</h1>
            <p className="font-noto-sans text-body-sm-14 text-color-11">
              Use your marketing team member credentials.
            </p>
          </header>

          <form className="flex flex-col gap-gap-16" onSubmit={onSubmit} noValidate>
            <div className="flex flex-col gap-gap-8">
              <Label
                htmlFor="email"
                className="font-onest text-body-sm-16 text-color-12"
              >
                Email
              </Label>
              <Input
                id="email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className={loginFieldClassName}
              />
            </div>
            <div className="flex flex-col gap-gap-8">
              <Label
                htmlFor="password"
                className="font-onest text-body-sm-16 text-color-12"
              >
                Password
              </Label>
              <PasswordInput
                id="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className={loginFieldClassName}
                toggleClassName="text-color-27 hover:text-color-16 focus-visible:ring-accent"
              />
            </div>
            <Button
              type="submit"
              variant="secondary"
              disabled={submitting}
              aria-busy={submitting}
              className={loginSubmitClassName}
            >
              {submitting ? 'Signing in…' : 'Sign In'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}