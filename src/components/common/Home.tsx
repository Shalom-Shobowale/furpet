import React, { useState } from "react";
import { motion } from "framer-motion";
import { useUser } from "../../hook/useUser";
import {
  Heart,
  Stethoscope,
  Home,
  Award,
  Users,
  Clock,
  ShoppingCart,
  Star,
  Filter,
} from "lucide-react";
import mockData from "../../data/mockData.json";
import ProductModal from "../../components/ProductModal";

type Product = {
  id: number;
  name: string;
  description: string;
  image: string;
  price: number;
  category: string;
};

const HomePage: React.FC = () => {
  const { user } = useUser();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [likedProducts, setLikedProducts] = useState<number[]>([]);

  const categories = [
    { id: "all", label: "All Products" },
    { id: "food", label: "Food" },
    { id: "toys", label: "Toys" },
    { id: "grooming", label: "Grooming" },
    { id: "clothes", label: "Clothes" },
  ];

  const petProducts: Product[] = mockData.petProducts || [];

  const filteredProducts =
    selectedCategory === "all"
      ? petProducts
      : petProducts.filter((product) => product.category === selectedCategory);

  const limitedProducts = filteredProducts.slice(0, 8);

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

  const getRoleIcon = () => {
    switch (user?.role) {
      case "pet-owner":
        return Heart;
      case "veterinarian":
        return Stethoscope;
      case "shelter":
        return Home;
      default:
        return Heart;
    }
  };

  const getRoleContent = () => {
    switch (user?.role) {
      case "pet-owner":
        return {
          title: "Welcome to Your Pet Care Dashboard",
          subtitle:
            "Everything you need to keep your furry friends healthy and happy",
          features: [
            {
              icon: Heart,
              title: "Pet Care Guides",
              desc: "Expert advice on health, nutrition, and training",
            },
            {
              icon: Users,
              title: "Product Catalog",
              desc: "Quality products for your pet's needs",
            },
            {
              icon: Clock,
              title: "24/7 Emergency Help",
              desc: "Quick access to emergency veterinary contacts",
            },
            {
              icon: Award,
              title: "Community Support",
              desc: "Connect with other pet owners and share experiences",
            },
          ],
        };
      case "veterinarian":
        return {
          title: "Your Professional Veterinary Portal",
          subtitle: "Manage your practice and help more pets in your community",
          features: [
            {
              icon: Users,
              title: "Profile Management",
              desc: "Update your professional information and credentials",
            },
            {
              icon: Clock,
              title: "Appointment System",
              desc: "Manage your schedule and availability slots",
            },
            {
              icon: Award,
              title: "Case Studies",
              desc: "Document and share your veterinary expertise",
            },
            {
              icon: Heart,
              title: "Patient Records",
              desc: "Secure access to patient history and treatments",
            },
          ],
        };
      case "shelter":
        return {
          title: "Animal Shelter Management Hub",
          subtitle: "Connect loving pets with their forever families",
          features: [
            {
              icon: Heart,
              title: "Pet Adoption Gallery",
              desc: "Showcase adoptable pets with detailed profiles",
            },
            {
              icon: Award,
              title: "Success Stories",
              desc: "Share heartwarming adoption success stories",
            },
            {
              icon: Clock,
              title: "Event Management",
              desc: "Organize adoption drives and community events",
            },
            {
              icon: Users,
              title: "Volunteer Coordination",
              desc: "Manage volunteers and their schedules",
            },
          ],
        };
      default:
        return {
          title: "Welcome to PetCare Central",
          subtitle: "Your comprehensive platform for pet care",
          features: [],
        };
    }
  };

  const roleContent = getRoleContent();
  const RoleIcon = getRoleIcon();

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-12 rounded-2xl bg-no-repeat bg-cover"
        style={{ backgroundImage: "url(bg.png)" }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="inline-flex p-4 bg-gradient-to-r from-green-500 to-blue-600 rounded-full mb-6"
        >
          <RoleIcon size={48} className="text-white" />
        </motion.div>

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          {roleContent.title}
        </h1>
        <p className="text-xl text-white mb-8 max-w-3xl mx-auto">
          {roleContent.subtitle}
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <div className="bg-white/80 rounded-full px-4 py-2 text-sm font-semibold text-gray-700">
            Role:{" "}
            {user?.role
              ?.replace("-", " ")
              .replace(/\b\w/g, (c) => c.toUpperCase())}
          </div>
          <div className="bg-white/80 rounded-full px-4 py-2 text-sm font-semibold text-gray-700">
            Member since: 2024
          </div>
          <div className="bg-white/80 rounded-full px-4 py-2 text-sm font-semibold text-green-700">
            Active
          </div>
        </div>
      </motion.div>

      {/* Categories Filter */}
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
          <span className="font-medium">{filteredProducts.length} products</span>
        </div>
      </div>

      {/* Product Cards (Limited to 8) */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-[90%] mx-auto">
        {limitedProducts.map((product, index) => (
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
              <div className="absolute top-3 right-3 bg-white/90 rounded-full px-2 py-1">
                <div className="flex items-center gap-1">
                  <Star size={14} className="text-yellow-500 fill-current" />
                  <span className="text-xs font-semibold">4.8</span>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-bold text-lg text-gray-800">{product.name}</h3>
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
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 flex items-center gap-2"
                >
                  <ShoppingCart size={16} />
                  Buy Now
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Features Section */}
      <div className="flex justify-center">
        <div className="grid md:grid-cols-2 gap-6 w-[90%]">
          {roleContent.features.map((feature, index) => {
            const FeatureIcon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 group"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg">
                    <FeatureIcon className="text-blue-600" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-gray-800 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">{feature.desc}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Product Modal */}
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

export default HomePage;
