import { Route, Routes } from 'react-router-dom'
import Home from '@/components/features/Home'
import ErrorPage from '@/components/features/ErrorPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="*" element={<ErrorPage />} />
    </Routes>
  )
}