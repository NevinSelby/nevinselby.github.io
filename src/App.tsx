import { lazy, Suspense } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import ScrollToTop from '@/components/layout/ScrollToTop';

import Home from '@/pages/Home';

const About = lazy(() => import('@/pages/About'));
const Experience = lazy(() => import('@/pages/Experience'));
const ExperienceDetail = lazy(() => import('@/pages/ExperienceDetail'));
const Projects = lazy(() => import('@/pages/Projects'));
const ProjectDetail = lazy(() => import('@/pages/ProjectDetail'));
const Publications = lazy(() => import('@/pages/Publications'));
const Newsletter = lazy(() => import('@/pages/Newsletter'));
const Media = lazy(() => import('@/pages/Media'));
const Contact = lazy(() => import('@/pages/Contact'));
const NotFound = lazy(() => import('@/pages/NotFound'));

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
      >
        <Suspense fallback={<div className="min-h-screen" />}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/experience/:slug" element={<ExperienceDetail />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/publications" element={<Publications />} />
          <Route path="/newsletter" element={<Newsletter />} />
          <Route path="/media" element={<Media />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <HelmetProvider>
      {/* Honors the visitor's "reduce motion" setting across every animation. */}
      <MotionConfig reducedMotion="user">
        <Router>
          <Layout>
            <ScrollToTop />
            <AnimatedRoutes />
          </Layout>
        </Router>
      </MotionConfig>
    </HelmetProvider>
  );
}

export default App;
