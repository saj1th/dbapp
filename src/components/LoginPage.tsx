import { useState, type FormEvent } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { GoogleLogo, Envelope, Lock } from '@phosphor-icons/react'
import { login } from '../auth'
import { CanvasTexture } from './CanvasTexture'

function OAuthButton({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button
      type="button"
      className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-border-strong bg-surface-2 px-4 py-2.5 text-sm font-medium text-fg transition hover:bg-white/[0.06]"
    >
      {icon}
      {label}
    </button>
  )
}

function Field({
  icon,
  type,
  placeholder,
  label,
  autoComplete,
}: {
  icon: React.ReactNode
  type: string
  placeholder: string
  label: string
  autoComplete?: string
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-muted">{label}</span>
      <div className="flex items-center gap-2.5 rounded-lg border border-border bg-canvas px-3 py-2.5 transition focus-within:border-accent/60">
        <span className="text-faint">{icon}</span>
        <input
          type={type}
          required
          placeholder={placeholder}
          autoComplete={autoComplete}
          className="w-full bg-transparent text-sm text-fg placeholder:text-faint focus:outline-none"
        />
      </div>
    </label>
  )
}

export function LoginPage() {
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    login()
    navigate({ to: '/' })
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-shell px-4">
      <CanvasTexture className="absolute inset-0" />

      <div className="relative w-full max-w-sm">
        {/* brand */}
        <div className="mb-7 flex flex-col items-center gap-3 text-center">
          <div className="grid size-11 place-items-center rounded-xl bg-accent/15 text-xl text-accent">
            ✦
          </div>
          <div>
            <h1 className="text-xl font-semibold text-fg">Sign in to xtend</h1>
            <p className="mt-1 text-sm text-muted">Welcome back — let's get you to your dashboard.</p>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6 shadow-[0_8px_30px_rgba(0,0,0,0.4)]">
          <div className="space-y-2.5">
            <OAuthButton icon={<GoogleLogo size={18} />} label="Continue with Google" />
          </div>

          <div className="my-5 flex items-center gap-3 text-xs text-faint">
            <span className="h-px flex-1 bg-border" />
            or
            <span className="h-px flex-1 bg-border" />
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            <Field
              label="Email"
              icon={<Envelope size={16} />}
              type="email"
              placeholder="you@company.com"
              autoComplete="email"
            />
            <Field
              label="Password"
              icon={<Lock size={16} />}
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
            />

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg border border-white/10 bg-[var(--btn-login-bg)] px-4 py-2.5 text-sm font-medium text-on-accent shadow-[0_1px_0_0_#ffffff15_inset] transition hover:bg-[var(--btn-login-bg-hover)] disabled:opacity-70"
            >
              {submitting ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
