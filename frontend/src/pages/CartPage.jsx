import api from '../api/axios';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export default function CartPage() {
    const { cart, removeFromCart, clearCart } = useCart();
    const navigate = useNavigate();

    // Calculate Total Price
    const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    if (cart.length === 0) {
        return (
            <div className="text-center mt-20">
                <h2 className="text-2xl font-bold text-gray-600">Your Cart is Empty 🛒</h2>
                <button onClick={() => navigate('/')} className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
                    Go Shopping
                </button>
            </div>
        );
    }

    const handleCheckout = async () => {
        try {
            // 1. Prepare the data exactly how the backend wants it
            const orderData = {
                items: cart.map(item => ({
                    sweet: item._id,       // Backend expects 'sweet' (the ID)
                    name: item.name,       // Store name for history
                    price: item.price,     // Store price at time of purchase
                    quantity: item.quantity
                })),
                totalAmount: totalPrice
            };

            // 2. Send to Backend
            const res = await api.post('/orders', orderData);

            if (res.status === 201) {
                alert("Order Placed Successfully! 🎉");
                clearCart(); // Empty the cart
                navigate('/'); // Go back home (or to an 'Order Success' page)
            }
        } catch (err) {
            console.error("Checkout Error:", err);
            alert("Checkout Failed. Check console for details.");
        }
    };

    return (
        <div className="container mx-auto p-6 bg-white shadow-lg rounded-lg mt-10 max-w-4xl">
            <h2 className="text-3xl font-bold mb-6 text-center text-blue-800">Shopping Cart</h2>

            <div className="overflow-x-auto">
                <table className="w-full mb-6">
                    <thead className="bg-gray-100 border-b">
                        <tr>
                            <th className="text-left p-4">Item</th>
                            <th className="text-center p-4">Price</th>
                            <th className="text-center p-4">Qty</th>
                            <th className="text-right p-4">Total</th>
                            <th className="text-center p-4">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cart.map((item) => (
                            <tr key={item._id} className="border-b hover:bg-gray-50">
                                <td className="p-4 flex items-center gap-4">
                                    <img src={item.imageUrl} alt={item.name} className="w-12 h-12 object-cover rounded" />
                                    <span className="font-bold">{item.name}</span>
                                </td>
                                <td className="text-center p-4">₹{item.price}</td>
                                <td className="text-center p-4 font-semibold">{item.quantity}</td>
                                <td className="text-right p-4 font-bold text-green-700">₹{item.price * item.quantity}</td>
                                <td className="text-center p-4">
                                    <button 
                                        onClick={() => removeFromCart(item._id)}
                                        className="text-red-500 hover:text-red-700 font-bold"
                                    >
                                        ✕
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="flex justify-between items-center border-t pt-6">
                <button onClick={clearCart} className="text-red-500 hover:underline">Clear Cart</button>
                
                <div className="text-right">
                    <h3 className="text-2xl font-bold">Total: ₹{totalPrice}</h3>
                    <button 
                        onClick={handleCheckout}
                        className="mt-2 bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 font-bold shadow-lg"
                    >
                        Checkout Now
                    </button>
                </div>
            </div>
        </div>
    );
}   