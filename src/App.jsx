import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';

// Home is eager: it is the landing page, and lazy-loading it would only add
// a request waterfall in front of the largest contentful paint.
import Home from './pages/Home';

// Everything else is split, so a first visit to / does not download the
// lettings page, the legal pages and four town pages it will never show.
const BlockManagement = lazy(() => import('./pages/BlockManagement'));
const PropertyMaintenance = lazy(() => import('./pages/PropertyMaintenance'));
const LettingsManagement = lazy(() => import('./pages/LettingsManagement'));
const About = lazy(() => import('./pages/About'));
const Areas = lazy(() => import('./pages/Areas'));
const AreaTown = lazy(() => import('./pages/AreaTown'));
const Work = lazy(() => import('./pages/Work'));
const Faqs = lazy(() => import('./pages/Faqs'));
const Contact = lazy(() => import('./pages/Contact'));
const Privacy = lazy(() => import('./pages/legal/Privacy'));
const Terms = lazy(() => import('./pages/legal/Terms'));
const Cookies = lazy(() => import('./pages/legal/Cookies'));
const Accessibility = lazy(() => import('./pages/legal/Accessibility'));
const NotFound = lazy(() => import('./pages/NotFound'));

/**
 * Holds the header clear of the viewport edge while a route chunk arrives.
 * Deliberately blank rather than a spinner: the chunks are small enough that
 * a spinner would flash rather than inform.
 */
function RouteFallback() {
  return <div className="min-h-[60svh]" aria-busy="true" />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />

        <Route
          path="/block-management"
          element={
            <Suspense fallback={<RouteFallback />}>
              <BlockManagement />
            </Suspense>
          }
        />
        <Route
          path="/property-maintenance"
          element={
            <Suspense fallback={<RouteFallback />}>
              <PropertyMaintenance />
            </Suspense>
          }
        />
        <Route
          path="/lettings-management"
          element={
            <Suspense fallback={<RouteFallback />}>
              <LettingsManagement />
            </Suspense>
          }
        />
        <Route
          path="/about"
          element={
            <Suspense fallback={<RouteFallback />}>
              <About />
            </Suspense>
          }
        />
        <Route
          path="/areas"
          element={
            <Suspense fallback={<RouteFallback />}>
              <Areas />
            </Suspense>
          }
        />
        <Route
          path="/areas/:town"
          element={
            <Suspense fallback={<RouteFallback />}>
              <AreaTown />
            </Suspense>
          }
        />
        <Route
          path="/work"
          element={
            <Suspense fallback={<RouteFallback />}>
              <Work />
            </Suspense>
          }
        />
        <Route
          path="/faqs"
          element={
            <Suspense fallback={<RouteFallback />}>
              <Faqs />
            </Suspense>
          }
        />
        <Route
          path="/contact"
          element={
            <Suspense fallback={<RouteFallback />}>
              <Contact />
            </Suspense>
          }
        />
        <Route
          path="/privacy"
          element={
            <Suspense fallback={<RouteFallback />}>
              <Privacy />
            </Suspense>
          }
        />
        <Route
          path="/terms"
          element={
            <Suspense fallback={<RouteFallback />}>
              <Terms />
            </Suspense>
          }
        />
        <Route
          path="/cookies"
          element={
            <Suspense fallback={<RouteFallback />}>
              <Cookies />
            </Suspense>
          }
        />
        <Route
          path="/accessibility"
          element={
            <Suspense fallback={<RouteFallback />}>
              <Accessibility />
            </Suspense>
          }
        />
        <Route
          path="*"
          element={
            <Suspense fallback={<RouteFallback />}>
              <NotFound />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  );
}
