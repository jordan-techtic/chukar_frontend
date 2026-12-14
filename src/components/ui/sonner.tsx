import { Toaster as Sonner, type ToasterProps } from 'sonner'

const toastClassNames = {
  toast:
    'group toast group-[.toaster]:bg-surface group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg font-noto-sans',
  description: 'group-[.toast]:text-muted-foreground',
  actionButton: 'group-[.toast]:bg-primary group-[.toast]:text-primary-foreground',
  cancelButton: 'group-[.toast]:bg-muted group-[.toast]:text-muted-foreground',
  title: 'font-onest text-body-sm-14 text-color-12',
  closeButton: 'group-[.toast]:border-border group-[.toast]:bg-surface',
  success: 'group-[.toaster]:border-border',
  error: 'group-[.toaster]:border-destructive',
} as const

export function Toaster({ ...props }: ToasterProps) {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      position="top-right"
      closeButton
      richColors
      expand
      visibleToasts={4}
      toastOptions={{
        classNames: toastClassNames,
      }}
      {...props}
    />
  )
}