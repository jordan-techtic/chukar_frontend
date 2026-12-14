import { FileText, Hash, Layers, ListOrdered } from 'lucide-react'
import { AppLayout } from '@/components/layout/AppLayout'
import { MetricCard } from '@/components/shared/MetricCard'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useCategoriesDemo } from '@/hooks/useCategoriesDemo'
import { useNotesMetrics } from '@/hooks/useNotesMetrics'

export default function Home() {
  const notes = useNotesMetrics()
  const categories = useCategoriesDemo()
  const meta = notes.data

  return (
    <AppLayout>
      <section className="flex flex-col gap-gap-24">
        <div className="flex flex-col gap-gap-8">
          <h1 className="font-onest text-body-20 text-color-12">Home</h1>
          <p className="font-noto-sans text-body-sm-14 text-color-11">
            Marketing calendar workspace overview and API connectivity.
          </p>
        </div>

        <div className="grid gap-gap-16 sm:grid-cols-2 xl:grid-cols-5">
          <MetricCard
            label="Notes total_count"
            value={meta?.total_count ?? null}
            icon={FileText}
            loading={notes.loading}
          />
          <MetricCard label="Notes page" value={meta?.page ?? null} icon={Hash} loading={notes.loading} />
          <MetricCard
            label="Notes limit"
            value={meta?.limit ?? null}
            icon={ListOrdered}
            loading={notes.loading}
          />
          <MetricCard label="Notes total" value={meta?.total ?? null} icon={Layers} loading={notes.loading} />
          <MetricCard
            label="Notes total_pages"
            value={meta?.total_pages ?? null}
            icon={ListOrdered}
            loading={notes.loading}
          />
        </div>

        {notes.error ? (
          <div className="flex items-center gap-3">
            <p className="text-sm text-muted-foreground" role="status">
              Notes metrics could not be refreshed.
            </p>
            <Button type="button" variant="outline" size="sm" onClick={() => void notes.retry()}>
              Retry notes
            </Button>
          </div>
        ) : null}

        <Card>
          <CardHeader>
            <CardTitle>API status — categories</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div role="status" aria-live="polite" className="text-sm text-foreground">
              {categories.loading && 'Checking API…'}
              {!categories.loading && categories.message && (
                <span>
                  {categories.message} ({categories.count} categories on this page).
                </span>
              )}
              {!categories.loading && categories.error && (
                <span className="text-muted-foreground">{categories.error}</span>
              )}
            </div>
            {!categories.loading && categories.error ? (
              <p className="text-xs text-muted-foreground">
                Sign in or ensure the backend is running at the configured API URL.
              </p>
            ) : null}
            <Button type="button" variant="outline" size="sm" onClick={() => void categories.retry()}>
              Retry categories request
            </Button>
          </CardContent>
        </Card>
      </section>
    </AppLayout>
  )
}