import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc, collection, addDoc, getDocs, updateDoc, increment } from 'firebase/firestore';
import { db } from '../firebase';
import { Product } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { ShoppingCart, ArrowLeft, Star, ShieldCheck, Truck } from 'lucide-react';
import { motion } from 'motion/react';

export const ProductDetailScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      const docRef = doc(db, 'products', id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setProduct({ id: docSnap.id, ...docSnap.data() } as Product);
      }
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!user || !product) {
      alert('Please login to add items to cart');
      return;
    }

    setAdding(true);
    try {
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
      navigate('/cart');
    } catch (err) {
      console.error(err);
    } finally {
      setAdding(false);
    }
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  if (!product) return <div className="flex items-center justify-center min-h-screen text-2xl font-bold">Product not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-gray-500 hover:text-indigo-600 mb-8 transition-colors group"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        <span className="font-medium">Back to Shop</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-3xl overflow-hidden bg-gray-50 aspect-square"
        >
          <img 
            src={product.imageUrl} 
            alt={product.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <div className="mb-6">
            <span className="bg-indigo-50 text-indigo-600 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
              {product.category}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4 leading-tight">
            {product.name}
          </h1>

          <div className="flex items-center space-x-4 mb-8">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <span className="text-gray-400 font-medium">(120+ Reviews)</span>
          </div>

          <p className="text-lg text-gray-600 mb-10 leading-relaxed">
            {product.description}
          </p>

          <div className="mt-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-sm text-gray-400 font-bold uppercase block mb-1">Price</span>
                <span className="text-4xl font-black text-gray-900">${product.price.toFixed(2)}</span>
              </div>
              <div className="text-right">
                <span className="text-sm text-green-600 font-bold block mb-1">In Stock</span>
                <span className="text-gray-400 text-sm">Ready to ship</span>
              </div>
            </div>

            <button 
              onClick={handleAddToCart}
              disabled={adding}
              className="w-full bg-gray-900 text-white py-5 rounded-2xl font-black text-lg hover:bg-indigo-600 transition-all shadow-2xl shadow-gray-200 flex items-center justify-center space-x-3 disabled:opacity-50"
            >
              {adding ? (
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <ShoppingCart className="w-6 h-6" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>

            <div className="grid grid-cols-2 gap-4 mt-10">
              <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-2xl">
                <ShieldCheck className="w-6 h-6 text-indigo-600" />
                <span className="text-sm font-bold text-gray-700">1 Year Warranty</span>
              </div>
              <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-2xl">
                <Truck className="w-6 h-6 text-indigo-600" />
                <span className="text-sm font-bold text-gray-700">Free Shipping</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
