import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useSearch } from '../context/SearchContext';

export default function Navbar() {
    const { cart } = useCart();
    const { searchQuery, setSearchQuery } = useSearch();
    const navigate = useNavigate();
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const role = localStorage.getItem('role');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('username');
        window.location.href = '/login';
    };

    return (
        <nav className="bg-blue-600 text-white shadow-lg sticky top-0 z-50">
            <div className="container mx-auto px-4 py-3 flex flex-col md:flex-row justify-between items-center gap-4">
                
                <Link to="/" className="text-2xl font-extrabold tracking-wide hover:scale-105 transition transform">
                    🍬 Sweet Shop
                </Link>

                <div className="relative w-full md:w-1/3">
                    <input
                        type="text"
                        placeholder="Search sweets..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-4 py-2 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-inner"
                    />
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute right-3 top-2.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>

                <div className="flex items-center gap-6 flex-wrap justify-center">
                    <Link to="/" className="hover:text-yellow-300 font-medium transition">Home</Link>
                    
                    <Link to="/cart" className="relative hover:text-yellow-300 font-medium transition flex items-center">
                        <span>Cart</span>
                        {totalItems > 0 && (
                            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full animate-bounce">
                                {totalItems}
                            </span>
                        )}
                    </Link>

                    <Link to="/my-orders" className="hover:text-yellow-300 font-medium transition">My Orders</Link>

                    {role === 'admin' && (
                        <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-md uppercase tracking-wider">
                            ADMIN
                        </span>
                    )}

                    <button 
                        onClick={handleLogout} 
                        className="bg-red-500 hover:bg-red-600 px-4 py-1.5 rounded-full font-bold text-sm shadow-md transition transform hover:-translate-y-0.5"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
}