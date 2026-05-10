import { createRouter, createRootRoute, createRoute, Outlet, useLocation } from '@tanstack/react-router';
import PropertyBrowsing from './pages/PropertyBrowsing';
import PropertyDetail from './pages/PropertyDetail';
import PropertyComparison from './pages/PropertyComparison';
import Shortlist from './pages/Shortlist';
import HomePage from './pages/HomePage';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import TicketManagement from './components/admin/TicketManagement';
import AuthGuard from './components/admin/AuthGuard';

// Root layout component that conditionally shows Navbar/Footer
function RootLayout() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen bg-white">
      {!isAdminRoute && <Navbar />}
      <Outlet />
      {!isAdminRoute && <Footer />}
    </div>
  );
}

// Root route
const rootRoute = createRootRoute({
  component: RootLayout,
});

// Home page route
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

// Property browsing route
const propertyBrowsingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/properties',
  component: PropertyBrowsing,
});

// Property detail route
const propertyDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/property/$propertyId',
  component: PropertyDetail,
});

// Property comparison route
const propertyComparisonRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/compare',
  component: PropertyComparison,
});

// Shortlist route
const shortlistRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/shortlist',
  component: Shortlist,
});

// Admin ticket management route (protected)
const adminTicketsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/tickets',
  component: () => (
    <AuthGuard>
      <TicketManagement />
    </AuthGuard>
  ),
});

// Create route tree
const routeTree = rootRoute.addChildren([
  homeRoute,
  propertyBrowsingRoute,
  propertyDetailRoute,
  propertyComparisonRoute,
  shortlistRoute,
  adminTicketsRoute,
]);

// Create router
export const router = createRouter({ routeTree });
