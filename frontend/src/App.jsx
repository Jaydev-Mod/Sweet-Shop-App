import { Routes, Route, Navigate } from 'react-router-dom'; // Removed BrowserRouter import
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AddSweet from './pages/AddSweet';
import EditSweet from './pages/EditSweet';
import Navbar from './components/Navbar';
import CartPage from './pages/CartPage';
import MyOrders from './pages/MyOrders';
import { CartProvider } from './context/CartContext';

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
};

export default function App() {
  return (
    <CartProvider>

      <Navbar />

      <div className="container mx-auto p-4">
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

    </CartProvider>

  );
}