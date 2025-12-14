import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useSearch } from '../context/SearchContext';

export default function Dashboard() {
    const [sweets, setSweets] = useState([]);
    const navigate = useNavigate();
    const { addToCart, cart } = useCart();
    const { searchQuery } = useSearch();

    const role = localStorage.getItem('role');

    const getCartQuantity = (sweetId) => {
        const item = cart.find(item => item._id === sweetId);
        return item ? item.quantity : 0;
    };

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
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="container mx-auto">
                
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">
                        🍬 Sweet Shop Dashboard
                    </h1>
                </div>

                {/* 2. CONTROL BAR (Filters Left, Add Button Right) */}
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
                    
                    {/* LEFT: Filters */}
                    <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                        <span className="text-gray-500 font-semibold text-sm uppercase tracking-wide">Filter By:</span>
                        
                        {/* Category Dropdown */}
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="bg-gray-50 border border-gray-300 text-gray-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 outline-none hover:bg-gray-100 transition cursor-pointer"
                        >
                            {categories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>

                        {/* Price Filter */}
                        <select
                            value={priceRange}
                            onChange={(e) => setPriceRange(e.target.value)}
                            className="bg-gray-50 border border-gray-300 text-gray-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 outline-none hover:bg-gray-100 transition cursor-pointer"
                        >
                            <option value="All">All Prices</option>
                            <option value="Under50">Under ₹50</option>
                            <option value="50to100">₹50 - ₹100</option>
                            <option value="Above100">Above ₹100</option>
                        </select>
                    </div>

                    {/* RIGHT: Add Button (Only for Admin) */}
                    {/* Logout Button REMOVED */}
                    {role === 'admin' && (
                        <Link 
                            to="/add-sweet" 
                            className="bg-green-600 hover:bg-green-700 text-white font-bold py-2.5 px-6 rounded-full shadow-md transition transform hover:-translate-y-0.5"
                        >
                            + Add Sweet
                        </Link>
                    )}
                </div>

                {/* 3. SWEETS GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {sweets.length === 0 ? (
                        <p className="text-gray-500 text-center col-span-full text-lg">No sweets available yet.</p>
                    ) : (
                        filteredSweets.map((sweet) => (
                            <div key={sweet._id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 border border-gray-100 flex flex-col">
                                
                                {/* Image Area */}
                                <div className="h-48 w-full bg-gray-200">
                                    {sweet.imageUrl ? (
                                        <img
                                            src={sweet.imageUrl}
                                            alt={sweet.name}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-400 font-semibold">
                                            No Image Available
                                        </div>
                                    )}
                                </div>

                                <div className="p-5 flex flex-col flex-grow">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-800 leading-tight">{sweet.name}</h3>
                                            <p className="text-xs text-blue-500 font-bold uppercase tracking-wide mt-1">{sweet.category}</p>
                                        </div>
                                        <span className="text-lg font-bold text-green-700 bg-green-50 px-2 py-1 rounded-lg border border-green-100">₹{sweet.price}</span>
                                    </div>

                                    <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-grow">{sweet.description}</p>

                                    {/* Action Area */}
                                    <div className="mt-auto pt-4 border-t border-gray-100">
                                        
                                        {/* Stock & Cart Logic */}
                                        <div className="flex justify-between items-center mb-3">
                                             <span className="text-xs font-semibold text-gray-400">Stock: {sweet.quantity}</span>
                                        </div>

                                        {sweet.quantity === 0 ? (
                                            // 1. OUT OF STOCK
                                            <button disabled className="w-full bg-gray-200 text-gray-400 py-2 rounded-lg cursor-not-allowed font-bold text-sm">
                                                Out of Stock
                                            </button>
                                        ) : getCartQuantity(sweet._id) > 0 ? (
                                            // 2. IN CART (+ / -)
                                            <div className="flex items-center justify-between w-full bg-blue-600 text-white rounded-lg shadow-md overflow-hidden">
                                                <button onClick={() => addToCart(sweet, -1)} className="px-4 py-2 hover:bg-blue-700 transition font-bold">-</button>
                                                <span className="font-bold text-sm">{getCartQuantity(sweet._id)}</span>
                                                <button 
                                                    disabled={getCartQuantity(sweet._id) >= sweet.quantity}
                                                    onClick={() => addToCart(sweet, 1)} 
                                                    className={`px-4 py-2 font-bold transition ${getCartQuantity(sweet._id) >= sweet.quantity ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700'}`}
                                                >
                                                    +
                                                </button>
                                            </div>
                                        ) : (
                                            // 3. ADD BUTTON
                                            <button 
                                                onClick={() => addToCart(sweet, 1)}
                                                className="w-full bg-blue-600 text-white py-2 rounded-lg font-bold shadow-md hover:bg-blue-700 transition text-sm"
                                            >
                                                Add to Cart
                                            </button>
                                        )}

                                        {/* Admin Edit/Delete */}
                                        {role === 'admin' && (
                                            <div className="flex justify-end items-center gap-3 mt-4 pt-2 border-t border-gray-100">
                                                <button onClick={() => navigate(`/edit-sweet/${sweet._id}`)} className="text-yellow-600 hover:text-yellow-700 text-sm font-semibold flex items-center gap-1">
                                                    ✏️ Edit
                                                </button>
                                                <button onClick={() => handleDelete(sweet._id)} className="text-red-500 hover:text-red-700 text-sm font-semibold flex items-center gap-1">
                                                    🗑️ Delete
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}