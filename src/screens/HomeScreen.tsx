import React, { useEffect, useState } from 'react';
import { collection, onSnapshot, query, addDoc, getDocs, doc, setDoc, updateDoc, increment } from 'firebase/firestore';
import { db, auth } from '../firebase';
import { Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';

const SAMPLE_PRODUCTS = [
  {
    name: "Premium Wireless Headphones",
    description: "High-fidelity audio with active noise cancellation and 40-hour battery life.",
    price: 299.99,
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1000",
    category: "Electronics"
  },
  {
    name: "Minimalist Leather Watch",
    description: "Elegant timepiece with genuine Italian leather strap and sapphire crystal.",
    price: 189.00,
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1000",
    category: "Accessories"
  },
  {
    name: "Smart Home Assistant",
    description: "Voice-controlled hub for your smart home with premium speaker quality.",
    price: 129.50,
    imageUrl: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?auto=format&fit=crop&q=80&w=1000",
    category: "Electronics"
  },
  {
    name: "Ergonomic Office Chair",
    description: "Breathable mesh back with adjustable lumbar support for all-day comfort.",
    price: 450.00,
    imageUrl: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=1000",
    category: "Furniture"
  },
  {
    name: "Professional Camera Lens",
    description: "Ultra-wide angle prime lens for stunning landscape and architectural photography.",
    price: 899.00,
    imageUrl: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1000",
    category: "Photography"
  },
  {
    name: "Organic Cotton Hoodie",
    description: "Sustainable and incredibly soft hoodie for everyday comfort.",
    price: 75.00,
    imageUrl: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=1000",
    category: "Apparel"
  }
];

export const HomeScreen: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const q = query(collection(db, 'products'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const productsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Product[];
      
      setProducts(productsData);
      setLoading(loading && false); // Only set loading false once
      setLoading(false);

      // Seed products if empty
      if (snapshot.empty && !loading) {
        seedProducts();
      }
    });

    return () => unsubscribe();
  }, []);

  const seedProducts = async () => {
    for (const p of SAMPLE_PRODUCTS) {
      await addDoc(collection(db, 'products'), p);
    }
  };

  const handleAddToCart = async (product: Product) => {
    if (!user) {
      alert('Please login to add items to cart');
      return;
    }

    const cartRef = doc(db, 'users', user.uid, 'cart', product.id);
    const cartSnap = await getDocs(collection(db, 'users', user.uid, 'cart'));
    const existingItem = cartSnap.docs.find(d => d.data().productId === product.id);

    if (existingItem) {
      await updateDoc(doc(db, 'users', user.uid, 'cart', existingItem.id), {
        quantity: increment(1)
      });
    } else {
      await addDoc(collection(db, 'users', user.uid, 'cart'), {
        productId: product.id,
        quantity: 1,
        productName: product.name,
        productPrice: product.price,
        productImageUrl: product.imageUrl
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-12">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-4xl font-black text-gray-900 tracking-tight mb-2"
        >
          Discover Products
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-gray-500"
        >
          Explore our curated collection of premium goods.
        </motion.p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onAddToCart={handleAddToCart} 
          />
        ))}
      </div>
    </div>
  );
};
