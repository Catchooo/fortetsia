import { lazy, Suspense } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { PageLoader } from './components/layout/PageLoader'
import { ScrollManager } from './components/layout/ScrollManager'
import { CustomCursor } from './components/ui/CustomCursor'
import { EASE } from './lib/motion'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

// Решта сторінок завантажується за потреби — швидший перший екран.
const DirectionPage = lazy(() => import('./pages/DirectionPage'))
const RestaurantPage = lazy(() => import('./pages/RestaurantPage'))
const GalleryPage = lazy(() => import('./pages/GalleryPage'))
const ContactsPage = lazy(() => import('./pages/ContactsPage'))

export default function App() {
  const location = useLocation()

  return (
    // reducedMotion="user": при prefers-reduced-motion переміщення/масштаб вимикаються, лишається лише плавна поява.
    <MotionConfig reducedMotion="user">
      <div className="grain">
        <a href="#main" className="skip-link">
          Перейти до вмісту
        </a>
        <ScrollManager />
        <CustomCursor />
        <Header />

        <main id="main" tabIndex={-1} className="overflow-x-clip outline-none">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.42, ease: EASE }}
            >
              <Suspense fallback={<PageLoader />}>
                <Routes location={location}>
                  <Route path="/" element={<Home />} />
                  <Route path="/directions/restaurant" element={<RestaurantPage />} />
                  <Route path="/directions/:slug" element={<DirectionPage />} />
                  <Route path="/gallery" element={<GalleryPage />} />
                  <Route path="/contacts" element={<ContactsPage />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}
