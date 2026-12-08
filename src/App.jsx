import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { LoadingState } from './components/common/LoadingState'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Doctors = lazy(() => import('./pages/Doctors'))
const Specialities = lazy(() => import('./pages/Specialities'))
const Services = lazy(() => import('./pages/Services'))
const Appointment = lazy(() => import('./pages/Appointment'))
const Gallery = lazy(() => import('./pages/Gallery'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingState />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="doctors" element={<Doctors />} />
            <Route path="specialities" element={<Specialities />} />
            <Route path="services" element={<Services />} />
            <Route path="appointment" element={<Appointment />} />
            <Route path="appointments" element={<Navigate to="/appointment" replace />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
