import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import ErrorPage from '@/components/features/ErrorPage'
import Home from '@/components/features/Home'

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
})