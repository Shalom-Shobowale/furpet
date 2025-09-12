// components/ProductModal.tsx
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart } from 'lucide-react';

interface ProductModalProps {
  product: {
    name: string;
    description: string;
    image: string;
    price: number;
    category: string;
  };
  onClose: () => void;
  isLiked: boolean;
  toggleLike: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, isLiked, toggleLike }) => {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex justify-center items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white rounded-lg shadow-xl max-w-lg w-full relative p-6"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.8 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button onClick={onClose} className="absolute top-3 right-3 text-gray-500 hover:text-red-500">
            <X size={24} />
          </button>

          {/* Product Image */}
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-60 object-cover rounded-md mb-4"
          />

          {/* Product Info */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-800">{product.name}</h2>
              <span className="text-xl text-green-600 font-semibold">${product.price}</span>
            </div>
            <p className="text-gray-600">{product.description}</p>
            <span className="inline-block bg-gray-100 text-sm px-3 py-1 rounded-full capitalize text-gray-600">
              {product.category}
            </span>
          </div>

          {/* Like Button */}
          <div className="mt-4 flex justify-end">
            <button
              onClick={toggleLike}
              className={`flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-md transition-colors ${
                isLiked ? 'text-red-500 bg-red-100' : 'text-gray-700 bg-gray-100 hover:bg-gray-200'
              }`}
            >
              <Heart size={18} fill={isLiked ? 'currentColor' : 'none'} />
              {isLiked ? 'Liked' : 'Like'}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProductModal;
