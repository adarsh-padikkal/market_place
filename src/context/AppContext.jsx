import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

const initialProducts = [
  {
    id: '1',
    title: 'Sony PlayStation 5',
    price: 499,
    category: 'Electronics',
    description: 'Barely used PS5 with one controller and original box.',
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    location: 'New York, NY',
    dateAdded: new Date().toISOString()
  },
  {
    id: '2',
    title: 'MacBook Pro M2 2023',
    price: 1200,
    category: 'Laptops',
    description: 'M2 chip, 16GB RAM, 512GB SSD. Perfect condition.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    location: 'San Francisco, CA',
    dateAdded: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: '3',
    title: 'Herman Miller Aeron Chair',
    price: 650,
    category: 'Furniture',
    description: 'Ergonomic office chair. Size B. Great condition.',
    image: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    location: 'Austin, TX',
    dateAdded: new Date(Date.now() - 172800000).toISOString()
  },
  {
    id: '4',
    title: 'Canon EOS R6',
    price: 1800,
    category: 'Cameras',
    description: 'Mirrorless camera body only. Low shutter count.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    location: 'Seattle, WA',
    dateAdded: new Date(Date.now() - 259200000).toISOString()
  }
];

export const AppProvider = ({ children }) => {
  // Authentication State
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('olx_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Products State
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem('olx_products');
    return savedProducts ? JSON.parse(savedProducts) : initialProducts;
  });

  // Categories
  const categories = ['Electronics', 'Laptops', 'Furniture', 'Cameras', 'Vehicles', 'Real Estate', 'Other'];

  // Save to localStorage whenever state changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('olx_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('olx_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('olx_products', JSON.stringify(products));
  }, [products]);

  const login = (username) => {
    setUser({ username });
  };

  const logout = () => {
    setUser(null);
  };

  const addProduct = (product) => {
    setProducts([product, ...products]);
  };

  return (
    <AppContext.Provider value={{ user, login, logout, products, addProduct, categories }}>
      {children}
    </AppContext.Provider>
  );
};
