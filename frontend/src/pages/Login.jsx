import { useState } from 'react';
import api from '../api/axios';
import { useNavigate, Link } from 'react-router-dom'; // Added Link

export default function Login() {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/auth/login', formData);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('role', res.data.user.role); 

            //alert('Login Successful');
            navigate('/'); 
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-96" autoComplete="off">
                <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">Login</h2>
                {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
                
                <input
                    type="email"
                    placeholder="Email"
                    className="w-full p-2 mb-4 border rounded"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    className="w-full p-2 mb-6 border rounded"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                />
                
                <button className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition">
                    Login
                </button>
                <p className="mt-4 text-center text-sm">
                    New here? <Link to="/register" className="text-blue-500">Register</Link>
                </p>
            </form>
        </div>
    );
}