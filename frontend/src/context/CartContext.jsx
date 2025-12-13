import { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    // Updated addToCart function
    // Updated addToCart function to handle increments and decrements
const addToCart = (sweet, change = 1) => {
    setCart((prevCart) => {
        const existingItem = prevCart.find((item) => item._id === sweet._id);

        if (existingItem) {
            const newQuantity = existingItem.quantity + change;

            if (newQuantity <= 0) {
                return prevCart.filter((item) => item._id !== sweet._id);
            }

            return prevCart.map((item) =>
                item._id === sweet._id
                    ? { ...item, quantity: newQuantity }
                    : item
            );
        } else {
            if (change > 0) {
                return [...prevCart, { ...sweet, quantity: change }];
            }
            return prevCart;
        }
    });
};

    const removeFromCart = (id) => {
        setCart(cart.filter((item) => item._id !== id));
    };

    const clearCart = () => {
        setCart([]);
    };

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);