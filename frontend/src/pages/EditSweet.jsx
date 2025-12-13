import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useNavigate, useParams } from 'react-router-dom';

export default function EditSweet() {
    const { id } = useParams(); // Get the ID from the URL
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        name: '', category: '', price: '', quantity: '', description: ''
    });
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);

    // 1. Load existing data when page opens
    useEffect(() => {
        const fetchSweet = async () => {
            try {
                const res = await api.get('/sweets'); // We should ideally get ONE, but let's filter from all for now to save backend work
                const sweet = res.data.find(s => s._id === id);
                if (sweet) {
                    setFormData({
                        name: sweet.name,
                        category: sweet.category,
                        price: sweet.price,
                        quantity: sweet.quantity,
                        description: sweet.description
                    });
                    setPreview(sweet.imageUrl); // Show existing image
                }
            } catch (err) {
                console.error(err);
            }
        };
        fetchSweet();
    }, [id]);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        setFile(selectedFile);
        setPreview(URL.createObjectURL(selectedFile)); // Show NEW image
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
                data.append('image', file); // Only append if user picked a new file
            }

            await api.put(`/sweets/${id}`, data); // PUT request to update
            alert('Sweet updated!');
            navigate('/');
        } catch (err) {
            alert('Error updating sweet');
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-full max-w-lg">
                <h2 className="text-2xl font-bold mb-6 text-blue-600">Edit Sweet</h2>
                
                <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" className="w-full p-2 mb-4 border rounded" />
                
                {/* Image Section */}
                <div className="mb-4">
                    <label className="block text-sm font-bold text-gray-700 mb-2">Update Image (Optional)</label>
                    <input type="file" accept="image/*" onChange={handleFileChange} className="w-full p-2 border rounded bg-gray-50" />
                    {preview && <img src={preview} alt="Preview" className="h-24 mt-2 object-contain" />}
                </div>

                <div className="flex gap-4 mb-4">
                    <input name="price" type="number" value={formData.price} onChange={handleChange} placeholder="Price" className="w-1/2 p-2 border rounded" />
                    <input name="quantity" type="number" value={formData.quantity} onChange={handleChange} placeholder="Qty" className="w-1/2 p-2 border rounded" />
                </div>

                <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" className="w-full p-2 mb-6 border rounded h-24" />

                <button className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700 font-bold">Update Sweet</button>
                <button type="button" onClick={() => navigate('/')} className="w-full mt-2 text-gray-500">Cancel</button>
            </form>
        </div>
    );
}