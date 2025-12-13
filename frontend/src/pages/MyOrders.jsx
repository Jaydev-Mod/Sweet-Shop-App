import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function MyOrders() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await api.get('/orders/my-orders');
                setOrders(res.data);
            } catch (err) {
                console.error("Error fetching orders:", err);
            }
        };
        fetchOrders();
    }, []);

    if (orders.length === 0) {
        return <div className="text-center mt-10 text-xl">You have no orders yet. 🛍️</div>;
    }

    return (
        <div className="container mx-auto p-6 max-w-4xl">
            <h2 className="text-3xl font-bold mb-6 text-blue-800">My Order History</h2>
            
            <div className="space-y-6">
                {orders.map((order) => (
                    <div key={order._id} className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
                        
                        {/* Order Header */}
                        <div className="flex justify-between border-b pb-4 mb-4">
                            <div>
                                <p className="text-sm text-gray-500">Order ID: <span className="font-mono">{order._id}</span></p>
                                <p className="text-sm text-gray-500">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                            </div>
                            <div className="text-right">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                    order.status === 'Completed' ? 'bg-green-100 text-green-700' : 
                                    order.status === 'Cancelled' ? 'bg-red-100 text-red-700' : 
                                    'bg-yellow-100 text-yellow-700'
                                }`}>
                                    {order.status}
                                </span>
                                <p className="text-xl font-bold mt-1">Total: ₹{order.totalAmount}</p>
                            </div>
                        </div>

                        {/* Order Items List */}
                        <div className="space-y-2">
                            {order.items.map((item, index) => (
                                <div key={index} className="flex justify-between text-gray-700 text-sm">
                                    <span>{item.quantity} x {item.name}</span>
                                    <span>₹{item.price * item.quantity}</span>
                                </div>
                            ))}
                        </div>

                    </div>
                ))}
            </div>
        </div>
    );
}