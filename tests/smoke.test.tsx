import type { ReactNode } from 'react'
import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import ErrorPage from '@/components/features/ErrorPage'
import Home from '@/components/features/Home'
import { MyProfilePage } from '@/components/luna-figma/MyProfilePage'
import { WeekCalendarDefaultPage } from '@/components/luna-figma/WeekCalendarDefaultPage'
import { FigmaScreenDataProvider } from '@/components/luna-figma/useFigmaScreenData'

vi.mock('@/hooks/useCategoriesDemo', () => ({
  useCategoriesDemo: () => ({
    loading: false,
    message: 'Categories loaded',
    count: 0,
    error: null,
    retry: vi.fn(),
  }),
}))

vi.mock('@/hooks/useNotesMetrics', () => ({
  useNotesMetrics: () => ({
    loading: false,
    data: {
      total_count: 0,
      page: 1,
      limit: 20,
      total: 0,
      total_pages: 0,
      notes: [],
      items: [],
    },
    error: null,
    retry: vi.fn(),
  }),
}))

vi.mock('@/components/luna-figma/useFigmaScreenData', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/components/luna-figma/useFigmaScreenData')>()
  return {
    ...actual,
    useFigmaScreenData: () => ({
      bound: true,
      values: {},
      submitting: false,
      status: '',
      errors: {},
      routePath: 'my-profile',
      setField: vi.fn(),
      submit: vi.fn(async () => true),
      reload: vi.fn(),
    }),
    usePublishedItems: () => ({ items: [], loaded: true, error: '' }),
    useDialogState: () => ({ isOpen: false, close: vi.fn() }),
    useCurrentUser: () => ({ name: 'Ada Lovelace', avatarUrl: '' }),
    figmaFieldProps: () => ({}),
    figmaFieldError: () => '',
    figmaActionProps: () => ({}),
    figmaUnresolvedActionProps: () => ({}),
    FigmaScreenDataProvider: ({ children }: { children: ReactNode }) => children,
  }
})

describe('smoke', () => {
  it('renders not found page', () => {
    render(
      <MemoryRouter>
        <ErrorPage />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument()
  })

  it('renders Home', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { name: /^home$/i })).toBeInTheDocument()
  })

  it('renders My Profile heading', () => {
    render(
      <MemoryRouter>
        <FigmaScreenDataProvider routePath="my-profile">
          <MyProfilePage />
        </FigmaScreenDataProvider>
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { name: /my profile/i })).toBeInTheDocument()
  })

  it('renders week calendar heading', () => {
    render(
      <MemoryRouter>
        <FigmaScreenDataProvider routePath="week-calendar-default">
          <WeekCalendarDefaultPage />
        </FigmaScreenDataProvider>
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { name: /marketing calendar/i })).toBeInTheDocument()
  })
})
