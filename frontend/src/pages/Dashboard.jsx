import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Dashboard() {
    const [sweets, setSweets] = useState([]);
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const role = localStorage.getItem('role');

    const [quantities, setQuantities] = useState({});

    const handleQuantityChange = (id, value) => {
        setQuantities({ ...quantities, [id]: value });
    };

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

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-blue-600">🍬 Sweet Shop Dashboard</h1>

                {/* Fixed Spacing: gap-2 brings them closer */}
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
                    sweets.map((sweet) => (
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

                                    <div className="flex items-center gap-2">
                                        {/* Quantity Input */}
                                        <input
                                            type="number"
                                            min="1"
                                            value={quantities[sweet._id] || 1} // Default to 1
                                            onChange={(e) => handleQuantityChange(sweet._id, e.target.value)}
                                            className="w-12 border rounded p-1 text-center text-sm"
                                        />

                                        <button
                                            // Pass the specific quantity for this sweet
                                            onClick={() => addToCart(sweet, quantities[sweet._id] || 1)}
                                            className="bg-blue-600 text-white px-3 py-1 rounded-full hover:bg-blue-700 text-xs font-bold shadow-sm transition"
                                        >
                                            Add +
                                        </button>
                                    </div>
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