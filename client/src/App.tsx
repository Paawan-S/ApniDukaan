import { Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import ProtectedRoute from './componets/ProtectedRoute'
import AppLayout from './pages/Applayout'
import Home from './pages/Home'
import Login from './pages/login'
import Products from './pages/Products'
import ProductPage from './pages/Productpage'
import SearchResults from './pages/Serachresults'
import FlashDeals from './pages/FlashDeals'
import Checkout from './pages/Checkout'
import MyOrders from './pages/Myorders'
import OrderTracking from './pages/OrderTracking'
import Addresses from './pages/Addresses'
import DeliveryDashboard from './pages/delivery/DeliveryDashboard'
import DeliveryLayout from './pages/delivery/DeliveryLayout'
import DeliveryLogin from './pages/delivery/DeliveryLogin'
import AdminDeliveryPartners from './pages/admin/AdminDeliveryPartners'
import AdminOrders from './pages/admin/AdminOrders'
import AdminProductForm from './pages/admin/AdminProductForm'
import AdminProducts from './pages/admin/AdminProducts'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminLayout from './pages/admin/AdminLayout'

const App = () => {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: { background: '#333', color: '#fff', borderRadius: '10px', fontSize: '14px' },
        }}
      />
      <Routes>
        {/* Auth page: no navbar or footer */}
        <Route path="/login" element={<Login />} />

        {/* Main pages: with navbar and footer */}
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:id" element={<ProductPage />} />
          <Route path="search" element={<SearchResults />} />
          <Route path="deals" element={<FlashDeals />} />

          {/* Pages meant only for logged-in users */}
          <Route element={<ProtectedRoute />}>
            <Route path="checkout" element={<Checkout />} />
            <Route path="orders" element={<MyOrders />} />
            <Route path="orders/:id" element={<OrderTracking />} />
            <Route path="addresses" element={<Addresses />} />
          </Route>
        </Route>
        {/* Admin pages */}
<Route path="/admin" element={<AdminLayout />}>
  <Route index element={<AdminDashboard />} />
  <Route path="products" element={<AdminProducts />} />
  <Route path="products/new" element={<AdminProductForm />} />
  <Route path="products/:id/edit" element={<AdminProductForm />} />
  <Route path="orders" element={<AdminOrders />} />
  <Route path="delivery-partners" element={<AdminDeliveryPartners />} />
</Route>

{/* Delivery Partner pages */}
<Route path="/delivery/login" element={<DeliveryLogin />} />
<Route path="/delivery" element={<DeliveryLayout />}>
  <Route index element={<DeliveryDashboard />} />
</Route>
      </Routes>
    </>
  )
}

export default App