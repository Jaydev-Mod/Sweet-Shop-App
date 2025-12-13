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
        description: ''
    });
    const [file, setFile] = useState(null); 
    const [preview, setPreview] = useState(null); 

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0]; 
        setFile(selectedFile);
        
        setPreview(URL.createObjectURL(selectedFile));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = new FormData();
            
            data.append('name', formData.name);
            data.append('category', formData.category);
            data.append('price', formData.price);
            data.append('quantity', formData.quantity);
            data.append('description', formData.description);
            
            if (file) {
                data.append('image', file);
            }

            await api.post('/sweets', data);
            
            alert('Sweet added successfully!');
            navigate('/'); 
        } catch (err) {
            console.error("Full Error:", err);
            alert('Error adding sweet: ' + (err.response?.data?.message || err.message));
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-full max-w-lg">
                <h2 className="text-2xl font-bold mb-6 text-blue-600">Add New Sweet (With File)</h2>
                
                <input name="name" placeholder="Sweet Name" onChange={handleChange} required className="w-full p-2 mb-4 border rounded" />
                
                {/* --- NEW FILE INPUT --- */}
                <label className="block mb-2 text-sm font-bold text-gray-700">Upload Image:</label>
                <input 
                    type="file" 
                    accept="image/*" // Only allow images
                    onChange={handleFileChange} 
                    className="w-full p-2 mb-4 border rounded bg-gray-50" 
                />
                
                {/* Image Preview */}
                {preview && (
                    <div className="mb-4 flex justify-center bg-gray-50 p-2 border rounded">
                        <img 
                            src={preview} 
                            alt="Preview" 
                            className="h-32 object-contain"
                        />
                    </div>
                )}
                {/* ---------------------- */}

                <input name="category" placeholder="Category" onChange={handleChange} required className="w-full p-2 mb-4 border rounded" />
                
                <div className="flex gap-4 mb-4">
                    <input name="price" type="number" placeholder="Price (₹)" onChange={handleChange} required className="w-1/2 p-2 border rounded" />
                    <input name="quantity" type="number" placeholder="Quantity" onChange={handleChange} required className="w-1/2 p-2 border rounded" />
                </div>

                <textarea name="description" placeholder="Description" onChange={handleChange} className="w-full p-2 mb-6 border rounded h-24" />

                <button className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700 font-bold transition">
                    Upload & Add
                </button>
                <button type="button" onClick={() => navigate('/')} className="w-full mt-2 text-gray-500 hover:text-gray-700">
                    Cancel
                </button>
            </form>
        </div>
    );
}