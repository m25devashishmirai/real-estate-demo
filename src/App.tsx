import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Preloader, CustomCursor, ScrollProgress } from './components/MotionPrimitives';
import { EnquiryModal, SavedDrawer, InboxDrawer, CompareTray, Toast } from './components/Overlays';
import { HomePage } from './pages/HomePage';
import { ListingsPage } from './pages/ListingsPage';
import { PropertyDetailPage } from './pages/PropertyDetailPage';
import { SellPage } from './pages/SellPage';
import { BrokersPage } from './pages/BrokersPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/listings" element={<ListingsPage />} />
          <Route path="/property/:id" element={<PropertyDetailPage />} />
          <Route path="/sell" element={<SellPage />} />
          <Route path="/brokers" element={<BrokersPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
};

export const App: React.FC = () => (
  <MotionConfig reducedMotion="user">
    <AppProvider>
      <HashRouter>
        <ScrollToTop />
        <Preloader />
        <CustomCursor />
        <ScrollProgress />
        <Navbar />
        <AnimatedRoutes />
        <Footer />
        <EnquiryModal />
        <SavedDrawer />
        <InboxDrawer />
        <CompareTray />
        <Toast />
      </HashRouter>
    </AppProvider>
  </MotionConfig>
);

export default App;
