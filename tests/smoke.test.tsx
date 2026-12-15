import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), back: vi.fn() }),
  redirect: vi.fn(),
  notFound: vi.fn(),
}))

import CategoryManagement from '@/components/features/CategoryManagement'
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

vi.mock('@/hooks/useCategories', () => ({
  useCategories: () => ({
    loading: false,
    data: [],
    error: null,
    retry: vi.fn(),
    search: '',
    setSearch: vi.fn(),
    creating: false,
    create: vi.fn(),
  }),
}))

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

  it('renders Manage Category heading and Create Category dialog on the ticket route', () => {
    render(
      <MemoryRouter initialEntries={['/marketing-team-member/category/new']}>
        <CategoryManagement />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { name: /manage category/i })).toBeInTheDocument()
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /create category/i })).toBeInTheDocument()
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

  it('renders Marketing Calendar heading on week calendar', () => {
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
