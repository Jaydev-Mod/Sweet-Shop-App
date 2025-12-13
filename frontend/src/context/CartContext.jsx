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
    const addToCart = (sweet, quantity = 1) => {
        const qty = parseInt(quantity);

        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item._id === sweet._id);

            if (existingItem) {
                return prevCart.map((item) =>
                    item._id === sweet._id
                        ? { ...item, quantity: item.quantity + qty } 
                        : item
                );
            } else {
                return [...prevCart, { ...sweet, quantity: qty }];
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