import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useSearch } from '../context/SearchContext';

export default function Dashboard() {
    const [sweets, setSweets] = useState([]);
    const navigate = useNavigate();
    const { addToCart, cart } = useCart();

    const role = localStorage.getItem('role');

    const [quantities, setQuantities] = useState({});

    const handleQuantityChange = (id, value) => {
        setQuantities({ ...quantities, [id]: value });
    };

    const getCartQuantity = (sweetId) => {
        const item = cart.find(item => item._id === sweetId);
        return item ? item.quantity : 0;
    };

    const { searchQuery } = useSearch();

    const [selectedCategory, setSelectedCategory] = useState("All");
    const [priceRange, setPriceRange] = useState("All");

    useEffect(() => {
        const fetchSweets = async () => {
            try {
                const res = await api.get('/sweets');
                setSweets(res.data);
            } catch (err) {
                console.error("Error fetching sweets:", err);
            }
        };
        fetchSweets();
    }, []);

    // 2. Logout Function
    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this sweet?")) {
            try {
                await api.delete(`/sweets/${id}`);
                setSweets(sweets.filter(sweet => sweet._id !== id));
            } catch (err) {
                alert('Error deleting sweet: ' + (err.response?.data?.message || err.message));
            }
        }
    };

    const filteredSweets = sweets.filter((sweet) => {
        const matchesSearch = sweet.name.toLowerCase().includes(searchQuery.toLowerCase());
        
        const matchesCategory = selectedCategory === "All" || sweet.category === selectedCategory;

        const price = parseFloat(sweet.price); 
        let matchesPrice = true;
        
        if (priceRange === "Under50") matchesPrice = price < 50;
        else if (priceRange === "50to100") matchesPrice = price >= 50 && price <= 100;
        else if (priceRange === "Above100") matchesPrice = price > 100;

        return matchesSearch && matchesCategory && matchesPrice;
    });

    const categories = ["All", ...new Set(sweets.map(s => s.category))];

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-blue-600">🍬 Sweet Shop Dashboard</h1>

                {/* --- SEARCH & FILTERS BAR --- */}
                <div className="bg-white p-4 rounded-lg shadow-sm mb-6 flex flex-wrap gap-4 items-center border border-gray-100">
                    {/* 2. Category Dropdown */}
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="p-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 bg-white"
                    >
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>

                    {/* 3. Price Filter */}
                    <select
                        value={priceRange}
                        onChange={(e) => setPriceRange(e.target.value)}
                        className="p-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 bg-white"
                    >
                        <option value="All">All Prices</option>
                        <option value="Under50">Under ₹50</option>
                        <option value="50to100">₹50 - ₹100</option>
                        <option value="Above100">Above ₹100</option>
                    </select>
                </div>

                <div className="flex gap-2">
                    {role === 'admin' && (
                        <Link to="/add-sweet" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 shadow">
                            + Add Sweet
                        </Link>
                    )}
                    <button
                        onClick={handleLogout}
                        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 shadow"
                    >
                        Logout
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {sweets.length === 0 ? (
                    <p className="text-gray-500 text-center col-span-3">No sweets available yet.</p>
                ) : (
                    filteredSweets.map((sweet) => (
                        <div key={sweet._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
                            {/* Display Image if it exists */}
                            {sweet.imageUrl ? (
                                <img
                                    src={sweet.imageUrl}
                                    alt={sweet.name}
                                    className="w-full h-48 object-cover"
                                />
                            ) : (
                                <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">
                                    No Image
                                </div>
                            )}

                            <div className="p-4">
                                <div className="flex justify-between items-center mb-1">
                                    <h3 className="text-xl font-bold text-gray-800">{sweet.name}</h3>

                                    {sweet.quantity === 0 ? (
                                        // 1. OUT OF STOCK STATE (Disabled)
                                        <button
                                            disabled
                                            className="w-28 bg-gray-400 text-white py-1 rounded-md cursor-not-allowed text-xs font-bold"
                                        >
                                            Out of Stock
                                        </button>
                                    ) : getCartQuantity(sweet._id) > 0 ? (
                                        // 2. IN CART STATE ([- Qty +])
                                        <div className="flex items-center justify-between w-28 bg-blue-600 text-white rounded-md shadow-sm font-bold">
                                            <button
                                                onClick={() => addToCart(sweet, -1)}
                                                className="px-3 py-1 hover:bg-blue-700 rounded-l-md transition"
                                            >
                                                -
                                            </button>
                                            <span className="text-sm">{getCartQuantity(sweet._id)}</span>
                                            <button
                                                // Disable "+" if adding one more would exceed stock
                                                disabled={getCartQuantity(sweet._id) >= sweet.quantity}
                                                onClick={() => addToCart(sweet, 1)}
                                                className={`px-3 py-1 rounded-r-md transition ${getCartQuantity(sweet._id) >= sweet.quantity ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700'}`}
                                            >
                                                +
                                            </button>
                                        </div>
                                    ) : (
                                        // 3. ADD BUTTON STATE
                                        <button
                                            onClick={() => addToCart(sweet, 1)}
                                            className="w-28 bg-blue-600 text-white py-1 rounded-md hover:bg-blue-700 text-sm font-bold shadow-sm transition"
                                        >
                                            ADD
                                        </button>
                                    )}
                                </div>

                                <p className="text-sm text-blue-500 font-semibold mb-2">{sweet.category}</p>
                                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{sweet.description}</p>

                                <div className="flex justify-between items-center mt-2">
                                    {/* Updated Currency to Rupees */}
                                    <span className="text-xl font-bold text-green-700">₹{sweet.price}</span>
                                    <div className="flex gap-2">
                                        {role === 'admin' && (
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => navigate(`/edit-sweet/${sweet._id}`)}
                                                    className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded hover:bg-yellow-200 text-sm font-bold"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(sweet._id)}
                                                    className="bg-red-100 text-red-600 px-3 py-1 rounded hover:bg-red-200 text-sm font-bold"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                    <span className="text-sm text-gray-500">Stock: {sweet.quantity}</span>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}