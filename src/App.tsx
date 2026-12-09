import { lazy, Suspense, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { EASE } from '@/components/ui/motion';
import { scrollToTop, startSmoothScroll } from '@/components/motion/smoothScroll';
import 'lenis/dist/lenis.css';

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
    // The old page fades out, the window jumps to the top while nothing is visible,
    // then the new page rises in. No visible scroll jump between pages.
    <AnimatePresence mode="wait" onExitComplete={scrollToTop}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } }}
        exit={{ opacity: 0, y: -10, transition: { duration: 0.22, ease: 'easeIn' } }}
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
  useEffect(startSmoothScroll, []);
  return (
    <HelmetProvider>
      {/* Honors the visitor's "reduce motion" setting across every animation. */}
      <MotionConfig reducedMotion="user">
        <Router>
          <Layout>
            <AnimatedRoutes />
          </Layout>
        </Router>
      </MotionConfig>
    </HelmetProvider>
  );
}

export default App;
