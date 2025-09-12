// Products.tsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Filter, Star } from "lucide-react";
import mockData from "../../data/mockData.json";
import ProductModal from "../../components/ProductModal"; // ⬅️ Import Modal

type Product = {
  id: number;
  name: string;
  description: string;
  image: string;
  price: number;
  category: string;
};


const Products: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [likedProducts, setLikedProducts] = useState<number[]>([]);

  const { petProducts } = mockData;

  const categories = [
    { id: "all", label: "All Products" },
    { id: "food", label: "Food" },
    { id: "toys", label: "Toys" },
    { id: "grooming", label: "Grooming" },
    { id: "clothes", label: "Clothes" },
  ];

  const filteredProducts =
    selectedCategory === "all"
      ? petProducts
      : petProducts.filter((product) => product.category === selectedCategory);

  const handleBuyNow = (productName: string) => {
    alert(
      `Thank you for your interest in ${productName}! This is a demo - no actual purchase will be made.`
    );
  };

  const toggleLike = (productId: number) => {
    setLikedProducts((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Pet Products</h2>
        <p className="text-gray-600">Quality products for your beloved pets</p>
      </div>

      {/* Category Buttons & Filter Info */}
      <div className="flex items-center justify-between flex-wrap gap-4 w-[90%] mx-auto">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full transition-all duration-300 ${
                selectedCategory === category.id
                  ? "bg-blue-500 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {category.label}
            </motion.button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-gray-600">
          <Filter size={20} />
          <span className="font-medium">
            {filteredProducts.length} products
          </span>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-[90%] mx-auto">
        {filteredProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
          >
            <div
              className="relative overflow-hidden cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1">
                <div className="flex items-center gap-1">
                  <Star size={14} className="text-yellow-500 fill-current" />
                  <span className="text-xs font-semibold">4.8</span>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-bold text-lg text-gray-800">
                  {product.name}
                </h3>
                <span className="text-2xl font-bold text-green-600">
                  ${product.price}
                </span>
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {product.description}
              </p>

              <div className="flex items-center justify-between">
                <span className="inline-block px-3 py-1 bg-gray-100 rounded-full text-xs text-gray-600 capitalize">
                  {product.category}
                </span>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleBuyNow(product.name)}
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors flex items-center gap-2"
                >
                  <ShoppingCart size={16} />
                  Buy Now
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Offers Section */}
      <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-8 text-center w-[90%] mx-auto">
        <ShoppingCart size={40} className="mx-auto text-orange-500 mb-4" />
        <h3 className="text-2xl font-bold mb-2">
          Special Offers Just for You!
        </h3>
        <p className="text-gray-600 mb-4">
          Check out our latest discounts on selected pet products.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-orange-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
        >
          View Offers
        </motion.button>
      </div>

      {/* Modal Component */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          isLiked={likedProducts.includes(selectedProduct.id)}
          toggleLike={() => toggleLike(selectedProduct.id)}
        />
      )}
    </div>
  );
};

export default Products;
