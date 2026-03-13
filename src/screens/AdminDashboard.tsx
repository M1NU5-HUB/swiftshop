import React, { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db, auth } from '../firebase';
import { Package, Plus, Image as ImageIcon, Tag, DollarSign, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [newProductId, setNewProductId] = useState('');

  const handleFirestoreError = (error: unknown, operationType: OperationType, path: string | null) => {
    console.error('Full Firestore Error Object:', error);
    const errInfo = {
      error: error instanceof Error ? error.message : String(error),
      code: (error as any)?.code || 'unknown',
      authInfo: {
        userId: auth.currentUser?.uid,
        email: auth.currentUser?.email,
        emailVerified: auth.currentUser?.emailVerified,
        isAnonymous: auth.currentUser?.isAnonymous,
        tenantId: auth.currentUser?.tenantId,
        providerInfo: auth.currentUser?.providerData.map(provider => ({
          providerId: provider.providerId,
          displayName: provider.displayName,
          email: provider.email,
          photoUrl: provider.photoURL
        })) || []
      },
      operationType,
      path
    };
    console.error('Firestore Error: ', JSON.stringify(errInfo));
    throw new Error(JSON.stringify(errInfo));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    const path = 'products';
    const parsedPrice = parseFloat(price);
    
    if (isNaN(parsedPrice)) {
      alert("Please enter a valid price.");
      setLoading(false);
      return;
    }

    const productData = {
      name,
      description,
      price: parsedPrice,
      imageUrl,
      category,
      createdAt: new Date().toISOString()
    };

    console.log("Attempting to save product:", productData);

    try {
      const docRef = await addDoc(collection(db, path), productData);

      setNewProductId(docRef.id);
      setShowModal(true);
      
      // Reset form
      setName('');
      setDescription('');
      setPrice('');
      setImageUrl('');
      setCategory('');
      setSuccess(true);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Success Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center"
          >
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Plus className="w-10 h-10 rotate-45" style={{ transform: 'rotate(0deg)' }} />
              <div className="absolute">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="bg-emerald-500 text-white p-2 rounded-full"
                >
                  <Plus className="w-6 h-6" />
                </motion.div>
              </div>
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-2">Product Added!</h3>
            <p className="text-gray-500 mb-8">Your new item is now live on the store for all customers.</p>
            
            <div className="space-y-3">
              <button 
                onClick={() => navigate(`/product/${newProductId}`)}
                className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
              >
                View Product
              </button>
              <button 
                onClick={() => setShowModal(false)}
                className="w-full bg-gray-100 text-gray-900 py-4 rounded-2xl font-bold hover:bg-gray-200 transition-all"
              >
                Add Another
              </button>
              <button 
                onClick={() => navigate('/')}
                className="w-full text-gray-400 text-sm font-medium hover:text-gray-600 transition-colors pt-2"
              >
                Back to Home
              </button>
            </div>
          </motion.div>
        </div>
      )}

      <header className="mb-12">
        <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-2">Admin Dashboard</h1>
        <p className="text-lg text-gray-500">Manage your store inventory and add new products.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl border border-gray-100 p-8 shadow-xl shadow-indigo-50"
          >
            <div className="flex items-center space-x-3 mb-8">
              <div className="p-3 bg-indigo-100 rounded-2xl text-indigo-600">
                <Plus className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Add New Product</h2>
            </div>

            {success && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-emerald-50 text-emerald-600 p-4 rounded-xl text-sm mb-6 border border-emerald-100 font-medium"
              >
                Product added successfully!
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">Product Name</label>
                  <div className="relative">
                    <Package className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                      placeholder="e.g. Wireless Mouse"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">Category</label>
                  <div className="relative">
                    <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      type="text" 
                      required
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                      placeholder="e.g. Electronics"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">Price ($)</label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input 
                    type="number" 
                    step="0.01"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                    placeholder="99.99"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">Image URL</label>
                <div className="relative">
                  <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input 
                    type="url" 
                    required
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">Description</label>
                <div className="relative">
                  <FileText className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                  <textarea 
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none resize-none"
                    placeholder="Tell us about the product..."
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Plus className="w-5 h-5" />
                    <span>Add Product to Store</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>

        <div className="space-y-6">
          <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-100">
            <h3 className="text-xl font-bold mb-4">Quick Tips</h3>
            <ul className="space-y-4 text-indigo-100 text-sm">
              <li className="flex items-start space-x-3">
                <div className="w-1.5 h-1.5 bg-white rounded-full mt-1.5 flex-shrink-0" />
                <span>Use high-quality Unsplash URLs for product images.</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-1.5 h-1.5 bg-white rounded-full mt-1.5 flex-shrink-0" />
                <span>Keep descriptions concise but informative.</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-1.5 h-1.5 bg-white rounded-full mt-1.5 flex-shrink-0" />
                <span>Categories help users filter products easily.</span>
              </li>
            </ul>
          </div>

          {imageUrl && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-3xl border border-gray-100 p-4 shadow-lg overflow-hidden"
            >
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 ml-1">Live Preview</p>
              <img 
                src={imageUrl} 
                alt="Preview" 
                className="w-full aspect-square object-cover rounded-2xl mb-4"
                onError={(e) => (e.currentTarget.src = 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?auto=format&fit=crop&q=80&w=500')}
              />
              <h4 className="font-bold text-gray-900 truncate">{name || 'Product Name'}</h4>
              <p className="text-indigo-600 font-black">${price || '0.00'}</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
