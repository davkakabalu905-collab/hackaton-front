import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './app/AuthContext';
import { ToastProvider } from './components/Toast';
import { CartProvider } from './features/orders/CartContext';
import { PublicLayout } from './layouts/PublicLayout';
import { CustomerLayout } from './layouts/CustomerLayout';
import { AdminLayout } from './layouts/AdminLayout';
import { AuthGate } from './layouts/RouteGuards';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ShopPage } from './pages/shop/ShopPage';
import { ProductDetailPage } from './pages/shop/ProductDetailPage';
import { CartPage } from './pages/shop/CartPage';
import { CustomerDashboardPage } from './pages/customer/CustomerDashboardPage';
import { ProfilePage } from './pages/customer/ProfilePage';
import { TwinPage } from './pages/customer/TwinPage';
import { RecommendationsPage } from './pages/customer/RecommendationsPage';
import { OrdersPage } from './pages/customer/OrdersPage';
import { FeedbackPage } from './pages/customer/FeedbackPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminProductsPage } from './pages/admin/AdminProductsPage';
import { AdminInventoryPage } from './pages/admin/AdminInventoryPage';
import { AdminOrdersPage } from './pages/admin/AdminOrdersPage';
import { AdminClientsPage } from './pages/admin/AdminClientsPage';
import { AdminSuppliersPage } from './pages/admin/AdminSuppliersPage';
import { AdminTwinsPage } from './pages/admin/AdminTwinsPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <CartProvider>
            <Routes>
              <Route element={<PublicLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/shop" element={<ShopPage />} />
                <Route path="/shop/products/:id" element={<ProductDetailPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>

              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              <Route
                path="/customer"
                element={
                  <AuthGate roles={['CUSTOMER']}>
                    <CustomerLayout />
                  </AuthGate>
                }
              >
                <Route index element={<Navigate to="/customer/dashboard" replace />} />
                <Route path="dashboard" element={<CustomerDashboardPage />} />
                <Route path="profile" element={<ProfilePage />} />
                <Route path="twin" element={<TwinPage />} />
                <Route path="recommendations" element={<RecommendationsPage />} />
                <Route path="orders" element={<OrdersPage />} />
                <Route path="feedback" element={<FeedbackPage />} />
              </Route>

              <Route
                path="/admin"
                element={
                  <AuthGate roles={['ADMIN', 'STAFF']} title="Espace réservé à l'administration du salon">
                    <AdminLayout />
                  </AuthGate>
                }
              >
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="dashboard" element={<AdminDashboardPage />} />
                <Route path="products" element={<AdminProductsPage />} />
                <Route path="inventory" element={<AdminInventoryPage />} />
                <Route path="orders" element={<AdminOrdersPage />} />
                <Route path="clients" element={<AdminClientsPage />} />
                <Route path="suppliers" element={<AdminSuppliersPage />} />
                <Route path="twins" element={<AdminTwinsPage />} />
              </Route>
            </Routes>
          </CartProvider>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
