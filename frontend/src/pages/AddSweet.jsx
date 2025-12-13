import { useState } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

export default function AddSweet() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        price: '',
        quantity: '',
        description: '',
        imageUrl: '' // <--- CHANGE 1: Added imageUrl to state
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/sweets', formData);
            alert('Sweet added successfully!');
            navigate('/');
        } catch (err) {
            alert('Error adding sweet');
            console.error(err);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-full max-w-lg">
                <h2 className="text-2xl font-bold mb-6 text-blue-600">Add New Sweet</h2>
                
                <input name="name" placeholder="Sweet Name" onChange={handleChange} required className="w-full p-2 mb-4 border rounded" />
                
                {/* CHANGE 2: Added Image URL Input */}
                <input 
                    name="imageUrl" 
                    placeholder="Image URL (e.g., https://example.com/sweet.jpg)" 
                    onChange={handleChange} 
                    className="w-full p-2 mb-4 border rounded" 
                />
                {formData.imageUrl && (
                    <div className="mb-4 flex justify-center bg-gray-50 p-2 border rounded">
                        <img 
                            src={formData.imageUrl} 
                            alt="Preview" 
                            className="h-32 object-contain"
                            onError={(e) => e.target.style.display = 'none'} // Hides if link is broken
                        />
                    </div>
                )}

                <input name="category" placeholder="Category (e.g., Cake)" onChange={handleChange} required className="w-full p-2 mb-4 border rounded" />
                
                <div className="flex gap-4 mb-4">
                    {/* CHANGE 3: Changed $ to ₹ */}
                    <input name="price" type="number" placeholder="Price (₹)" onChange={handleChange} required className="w-1/2 p-2 border rounded" />
                    <input name="quantity" type="number" placeholder="Quantity" onChange={handleChange} required className="w-1/2 p-2 border rounded" />
                </div>

                <textarea name="description" placeholder="Description" onChange={handleChange} className="w-full p-2 mb-6 border rounded h-24" />

                <button className="w-full bg-green-500 text-white p-3 rounded hover:bg-green-600 font-bold">
                    Add to Inventory
                </button>
                <button type="button" onClick={() => navigate('/')} className="w-full mt-2 text-gray-500 hover:text-gray-700">
                    Cancel
                </button>
            </form>
        </div>
    );
}