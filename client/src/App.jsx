import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { EnquiryProvider } from './context/EnquiryContext';
import { SiteProvider } from './context/SiteContext';
import { MoodboardProvider } from './context/MoodboardContext';
import Layout from './components/layout/Layout';
import AdminLayout from './admin/components/AdminLayout';
import ProtectedRoute from './admin/components/ProtectedRoute';

// Public Pages
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import AboutPage from './pages/AboutPage';
import ManufacturingPage from './pages/ManufacturingPage';
import ContactPage from './pages/ContactPage';
import RequestQuotePage from './pages/RequestQuotePage';
import NotFoundPage from './pages/NotFoundPage';

// Admin Pages
import AdminLogin from './admin/pages/AdminLogin';
import AdminSetup from './admin/pages/AdminSetup';
import Dashboard from './admin/pages/Dashboard';
import AdminProducts from './admin/pages/AdminProducts';
import AdminProductForm from './admin/pages/AdminProductForm';
import AdminCategories from './admin/pages/AdminCategories';
import AdminProjects from './admin/pages/AdminProjects';
import AdminProjectForm from './admin/pages/AdminProjectForm';
import AdminEnquiries from './admin/pages/AdminEnquiries';
import AdminEnquiryDetail from './admin/pages/AdminEnquiryDetail';
import AdminTestimonials from './admin/pages/AdminTestimonials';
import AdminSettings from './admin/pages/AdminSettings';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HelmetProvider>
        <AuthProvider>
          <EnquiryProvider>
            <SiteProvider>
              <MoodboardProvider>
                <BrowserRouter>
                  <Toaster
                    position="top-right"
                    toastOptions={{
                      duration: 3000,
                      style: {
                        background: '#1E1916',
                        color: '#FCFBF8',
                        borderRadius: '12px',
                        border: '1px solid #B8935A',
                        fontSize: '13px',
                      },
                      success: { iconTheme: { primary: '#B8935A', secondary: '#FCFBF8' } },
                      error: { iconTheme: { primary: '#dc2626', secondary: '#FCFBF8' } },
                    }}
                  />
                  <Routes>
                    {/* Public Routes */}
                    <Route element={<Layout />}>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/products" element={<ProductsPage />} />
                      <Route path="/products/:slug" element={<ProductDetailPage />} />
                      <Route path="/projects" element={<ProjectsPage />} />
                      <Route path="/projects/:slug" element={<ProjectDetailPage />} />
                      <Route path="/about" element={<AboutPage />} />
                      <Route path="/manufacturing" element={<ManufacturingPage />} />
                      <Route path="/contact" element={<ContactPage />} />
                      <Route path="/request-quote" element={<RequestQuotePage />} />
                      <Route path="*" element={<NotFoundPage />} />
                    </Route>

                    {/* Admin Routes */}
                    <Route path="/admin/login" element={<AdminLogin />} />
                    <Route path="/admin/setup" element={<AdminSetup />} />
                    <Route
                      path="/admin"
                      element={
                        <ProtectedRoute>
                          <AdminLayout />
                        </ProtectedRoute>
                      }
                    >
                      <Route index element={<Dashboard />} />
                      <Route path="products" element={<AdminProducts />} />
                      <Route path="products/new" element={<AdminProductForm />} />
                      <Route path="products/edit/:id" element={<AdminProductForm />} />
                      <Route path="categories" element={<AdminCategories />} />
                      <Route path="projects" element={<AdminProjects />} />
                      <Route path="projects/new" element={<AdminProjectForm />} />
                      <Route path="projects/edit/:id" element={<AdminProjectForm />} />
                      <Route path="enquiries" element={<AdminEnquiries />} />
                      <Route path="enquiries/:id" element={<AdminEnquiryDetail />} />
                      <Route path="testimonials" element={<AdminTestimonials />} />
                      <Route path="settings" element={<AdminSettings />} />
                    </Route>
                  </Routes>
                </BrowserRouter>
              </MoodboardProvider>
            </SiteProvider>
          </EnquiryProvider>
        </AuthProvider>
      </HelmetProvider>
    </MotionConfig>
  );
}

export default App;
