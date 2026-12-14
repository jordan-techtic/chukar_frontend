import { AppLayout } from '@/components/layout/AppLayout'
import { useCategoriesDemo } from '@/hooks/useCategoriesDemo'

export default function Home() {
  const categories = useCategoriesDemo()

  return (
    <AppLayout>
      <section className="flex flex-col gap-gap-24">
        <div className="flex flex-col gap-gap-8">
          <h1 className="font-onest text-body-20 text-color-12">Home</h1>
          <p className="font-noto-sans text-body-sm-14 text-color-11">
            Marketing calendar workspace overview and API connectivity.
          </p>
        </div>

        <article className="rounded-lg border border-border bg-surface p-pad-24 shadow-sm">
          <h2 className="font-onest text-body-20 text-color-12">API status — categories</h2>
          <div className="mt-gap-16 space-y-gap-12">
            <div role="status" aria-live="polite" className="font-noto-sans text-body-sm-14 text-color-11">
              {categories.loading && 'Checking API…'}
              {!categories.loading && categories.message && (
                <span>
                  {categories.message} ({categories.count} categories on this page).
                </span>
              )}
              {!categories.loading && categories.error && (
                <span>{categories.error}</span>
              )}
            </div>
            {!categories.loading && categories.error ? (
              <p className="font-noto-sans text-caption-13 text-color-11">
                Authenticate via login (future) or set token in dev.
              </p>
            ) : null}
            <button
              type="button"
              className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-surface px-pad-16 font-noto-sans text-body-sm-14 text-color-12 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              onClick={() => void categories.retry()}
            >
              Retry categories request
            </button>
          </div>
        </article>
      </section>
    </AppLayout>
  )
}