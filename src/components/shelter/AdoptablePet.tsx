import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Filter, Search, MapPin } from 'lucide-react';
import mockData from '../../data/mockData.json';

const AdoptablePets: React.FC = () => {
  const [selectedType, setSelectedType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const { adoptablePets } = mockData;

  const petTypes = ['all', 'dog', 'cat', 'rabbit'];

  const filteredPets = adoptablePets.filter(pet => {
    const matchesType = selectedType === 'all' || pet.type === selectedType;
    const matchesSearch = pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pet.breed.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  const handleAdoptClick = (petName: string) => {
    alert(`Thank you for your interest in adopting ${petName}! Please contact our shelter to begin the adoption process.`);
  };

  return (
    <div className="space-y-8">
      <div className="text-center ">
        <Heart size={64} className="mx-auto text-pink-500 mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Adoptable Pets</h2>
        <p className="text-gray-600">Find your perfect companion and give them a loving home</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8 w-[90%] mx-auto justify-between">
        <div className="relative flex-1">
          <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search pets by name or breed..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:border-green-500 focus:outline-none transition-colors"
          />
        </div>
        
        <div className="flex gap-2">
          {petTypes.map((type) => (
            <motion.button
              key={type}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedType(type)}
              className={`px-4 py-2 rounded-full transition-all duration-300 capitalize ${
                selectedType === type
                  ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {type === 'all' ? 'All Pets' : `${type}s`}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between mb-6 w-[90%] mx-auto">
        <div className="flex items-center gap-2 text-gray-600">
          <Filter size={20} />
          <span className="font-medium">{filteredPets.length} pets available</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 w-[90%] mx-auto">
        {filteredPets.map((pet, index) => (
          <motion.div
            key={pet.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
          >
            <div className="relative overflow-hidden">
              <img
                src={pet.image}
                alt={pet.name}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2">
                <Heart size={20} className="text-gradient-to-r from-blue-500 to-green-500"  />
              </div>
              <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
                {pet.age}
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-xl text-gray-800 mb-1">{pet.name}</h3>
                  <p className="text-gray-600 font-medium">{pet.breed}</p>
                </div>
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold capitalize">
                  {pet.type}
                </span>
              </div>
              
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">{pet.description}</p>
              
              <div className="flex items-center gap-2 mb-4 text-sm text-gray-500">
                <MapPin size={16} />
                <span>Available at Pet Haven Shelter</span>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleAdoptClick(pet.name)}
                className="w-full bg-gradient-to-r from-blue-500 to-green-500 text-white font-semibold py-3 px-6 rounded-lg hover:from-pink-600 hover:to-purple-700 transition-all duration-300 shadow-lg"
              >
                Adopt {pet.name}
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredPets.length === 0 && (
        <div className="text-center py-12">
          <Heart size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-500">No pets found matching your criteria.</p>
        </div>
      )}

      <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-8 w-[90%] mx-auto">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Adoption Information</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="bg-pink-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
              <Heart size={24} className="text-pink-600" />
            </div>
            <h4 className="font-semibold mb-2">Application Process</h4>
            <p className="text-sm text-gray-600">Fill out our adoption application and meet your new friend</p>
          </div>
          <div className="text-center">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
              <Search size={24} className="text-blue-600" />
            </div>
            <h4 className="font-semibold mb-2">Home Visit</h4>
            <p className="text-sm text-gray-600">We'll visit to ensure a safe and loving environment</p>
          </div>
          <div className="text-center">
            <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
              <MapPin size={24} className="text-green-600" />
            </div>
            <h4 className="font-semibold mb-2">Take Home</h4>
            <p className="text-sm text-gray-600">Complete the adoption and welcome your new family member</p>
          </div>
        </div>
        
        <div className="mt-8 text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
          >
            Start Adoption Process
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default AdoptablePets;