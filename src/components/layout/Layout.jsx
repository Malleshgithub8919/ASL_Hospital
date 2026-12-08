import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { CallFloatingButton } from '../common/CallFloatingButton'
import { WhatsAppFloatingButton } from '../common/WhatsAppFloatingButton'

export function Layout() {
  const location = useLocation()
  const isFormPage = location.pathname === '/contact' || location.pathname === '/appointment'
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'auto' }) }, [location.pathname])
  return (
    <>
      <Header />
      <main id="main-content"><Outlet /></main>
      <Footer />
      <div className={isFormPage ? 'hidden md:block' : ''}>
        <CallFloatingButton />
        <WhatsAppFloatingButton />
      </div>
    </>
  )
}
