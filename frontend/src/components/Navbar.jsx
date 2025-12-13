import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext'; 
import { useSearch } from '../context/SearchContext';

export default function Navbar() {
    const { cart } = useCart(); 
    const { searchQuery, setSearchQuery } = useSearch();
    const navigate = useNavigate();

    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('cart'); 
        
        window.location.href = '/login'; 
    };

    return (
        <nav className="bg-blue-600 text-white shadow-lg p-4 sticky top-0 z-50">
            {/* CHANGE 1: Added 'gap-4' here for spacing */}
            <div className="container mx-auto flex justify-between items-center gap-4">
                
                <Link to="/" className="text-2xl font-bold hover:text-gray-200 transition shrink-0">
                    🍬 Sweet Shop
                </Link>

                <div className="flex-grow max-w-md mx-4 hidden md:block">
                    <input 
                        type="text" 
                        placeholder="🔍 Search sweets..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-4 py-2 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-300 shadow-inner"
                    />
                </div>

                <div className="flex items-center gap-6 font-semibold shrink-0">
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
                            <Link to="/my-orders" className="hover:text-yellow-300 transition">
                                My Orders
                            </Link>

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