import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AddSweet from './pages/AddSweet';
import EditSweet from './pages/EditSweet';

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default route redirects to login for now */}
        <Route path="/" element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        } />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {/* ... inside Routes ... */}
        <Route path="/add-sweet" element={
          <PrivateRoute>
            <AddSweet />
          </PrivateRoute>
        } />
        <Route path="/edit-sweet/:id" element={<EditSweet />} />
      </Routes>
    </BrowserRouter>
  );
}