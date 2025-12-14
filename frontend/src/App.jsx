import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AddSweet from './pages/AddSweet';
import EditSweet from './pages/EditSweet';
import Navbar from './components/Navbar';
import CartPage from './pages/CartPage';
import MyOrders from './pages/MyOrders';
import Footer from './components/Footer'; // <--- 1. Import Footer
import { CartProvider } from './context/CartContext';

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
};

export default function App() {
  const location = useLocation();
  const hideNavbarPaths = ['/login', '/register'];
  const isAuthPage = hideNavbarPaths.includes(location.pathname);

  return (
    <CartProvider>

      <div className="flex flex-col min-h-screen bg-gray-50">

        {!isAuthPage && <Navbar />}

        <div className={`flex-grow ${isAuthPage ? "" : "container mx-auto p-4"}`}>
          <Routes>
            <Route path="/" element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            } />

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route path="/add-sweet" element={
              <PrivateRoute>
                <AddSweet />
              </PrivateRoute>
            } />

            <Route path="/edit-sweet/:id" element={<EditSweet />} />
            <Route path="/cart" element={<CartPage />} />

            <Route path="/my-orders" element={
              <PrivateRoute>
                <MyOrders />
              </PrivateRoute>
            } />
          </Routes>
        </div>

        {!isAuthPage && <Footer />}

      </div>

    </CartProvider>
  );
}