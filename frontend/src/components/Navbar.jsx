import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext'; // Import the Cart brain

export default function Navbar() {
    const { cart } = useCart(); // Get cart data
    const navigate = useNavigate();

    // Check if user is logged in
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    const handleLogout = () => {
        // Clear all data
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('cart'); 
        
        window.location.href = '/login'; 
    };

    return (
        <nav className="bg-blue-600 text-white shadow-lg p-4 sticky top-0 z-50">
            <div className="container mx-auto flex justify-between items-center">
                
                <Link to="/" className="text-2xl font-bold hover:text-gray-200 transition">
                    🍬 Sweet Shop
                </Link>

                <div className="flex items-center gap-6 font-semibold">
                    <Link to="/" className="hover:text-yellow-300 transition">Home</Link>
                    
                    <Link to="/cart" className="relative flex items-center hover:text-yellow-300 transition">
                        <span>Cart</span>
                        {cart.length > 0 && (
                            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow-sm border border-white">
                                {cart.length}
                            </span>
                        )}
                    </Link>

                    {token ? (
                        <div className="flex items-center gap-4">
                            {/* NEW: My Orders Link (Only for logged-in users) */}
                            <Link to="/my-orders" className="hover:text-yellow-300 transition">
                                My Orders
                            </Link>

                            {/* Show Role Badge */}
                            <span className={`text-xs px-2 py-1 rounded uppercase border ${role === 'admin' ? 'border-yellow-400 text-yellow-400' : 'border-gray-300 text-gray-300'}`}>
                                {role}
                            </span>
                            
                            <button 
                                onClick={handleLogout} 
                                className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded-md text-sm transition shadow"
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="bg-green-500 hover:bg-green-600 text-white px-4 py-1.5 rounded-md text-sm transition shadow">
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}