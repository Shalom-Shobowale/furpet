import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Utensils, Scissors, GraduationCap, Search } from 'lucide-react';
import mockData from '../../data/mockData.json';

const PetCare: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { petCareGuides } = mockData;

  const categories = [
    { id: 'all', label: 'All Guides', icon: Heart },
    { id: 'health', label: 'Health', icon: Heart },
    { id: 'feeding', label: 'Nutrition', icon: Utensils },
    { id: 'grooming', label: 'Grooming', icon: Scissors },
    { id: 'training', label: 'Training', icon: GraduationCap },
  ];

  const filteredGuides = selectedCategory === 'all' 
    ? petCareGuides 
    : petCareGuides.filter(guide => guide.category === selectedCategory);

  return (
    <div className="space-y-8 " >
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Pet Care Guides</h2>
        <p className="text-gray-600">Everything you need to keep your pet healthy and happy</p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 ">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Icon size={18} />
              <span className="font-medium">{category.label}</span>
            </motion.button>
          );
        })}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 w-[90%] mx-auto">
        {filteredGuides.map((guide, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6"
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="p-2 bg-blue-100 rounded-lg">
                {categories.find(cat => cat.id === guide.category)?.icon && (
                  React.createElement(categories.find(cat => cat.id === guide.category)!.icon, { size: 24, className: "text-blue-600" })
                )}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-800 mb-2">{guide.title}</h3>
                <span className="inline-block px-2 py-1 bg-gray-100 rounded-full text-xs text-gray-600 capitalize mb-3">
                  {guide.category}
                </span>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed">{guide.content}</p>
          </motion.div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-8 text-center w-[90%] mx-auto">
        <Search size={48} className="mx-auto text-green-600 mb-4" />
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Need More Help?</h3>
        <p className="text-gray-600 mb-4">
          Can't find what you're looking for? Our expert veterinarians are here to help!
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors"
        >
          Contact a Vet
        </motion.button>
      </div>
    </div>
  );
};

export default PetCare;