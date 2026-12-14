import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import ErrorPage from '@/components/features/ErrorPage'

describe('smoke', () => {
  it('renders not found page', () => {
    const { getByRole } = render(
      <MemoryRouter>
        <ErrorPage />
      </MemoryRouter>,
    )
    expect(getByRole('heading', { name: /page not found/i })).toBeInTheDocument()
  })
})