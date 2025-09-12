import React from "react";
import { motion } from "framer-motion";
import { Phone, AlertTriangle, Clock, MapPin } from "lucide-react";
import mockData from "../../data/mockData.json";

const Emergency: React.FC = () => {
  const { emergencyContacts } = mockData;

  const handleCall = (phone: string) => {
    window.open(`tel:${phone}`, "_self");
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <AlertTriangle size={64} className="mx-auto text-red-500 mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Emergency Contacts
        </h2>
        <p className="text-gray-600">
          Quick access to emergency veterinary services
        </p>
      </div>

      <div className="bg-red-50 border border-red-200 rounded-xl p-6 w-[90%] mx-auto">
        <div className="flex items-start gap-4">
          <AlertTriangle
            className="text-red-500 flex-shrink-0 mt-1"
            size={24}
          />
          <div>
            <h3 className="text-lg font-bold text-red-800 mb-2">
              Pet Emergency Guidelines
            </h3>
            <ul className="text-red-700 space-y-1 text-sm">
              <li>• Stay calm and assess the situation</li>
              <li>• Call ahead to the emergency clinic</li>
              <li>• Bring your pet's medical records if possible</li>
              <li>• Never give human medications to pets</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 w-[90%] mx-auto my-16">
        {emergencyContacts.map((contact, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-red-100 rounded-full">
                <Phone className="text-red-600" size={24} />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-800 mb-2">
                  {contact.name}
                </h3>
                <div className="flex items-center gap-2 mb-3">
                  <Phone size={16} className="text-gray-500" />
                  <span className="text-gray-600">{contact.phone}</span>
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <MapPin size={16} className="text-gray-500" />
                  <span className="text-gray-600">{contact.address}</span>
                </div>
                <motion.a
                  href="tel:+2349038186039"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleCall(contact.phone)}
                  className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-6 py-2 rounded-lg font-semibold transition-colors w-full"
                >
                  Call Now
                </motion.a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6 w-[90%] mx-auto">
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Clock className="text-yellow-600" size={32} />
            <h3 className="text-xl font-bold text-gray-800">Emergency Hours</h3>
          </div>
          <div className="space-y-2 text-gray-700">
            <div className="flex justify-between">
              <span>24/7 Emergency Line:</span>
              <a href="tel:+2349038186039" className="font-semibold">
                (+234) 9038 186 6039
              </a>
            </div>
            <div className="flex justify-between">
              <span>Poison Control:</span>
              <a href="tel:+2349038186039" className="font-semibold">
                (+234) 9038 186 6039
              </a>
            </div>
            <div className="flex justify-between">
              <span>Weekend Hours:</span>
              <span className="font-semibold">8 AM - 10 PM</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="text-blue-600" size={32} />
            <h3 className="text-xl font-bold text-gray-800">Emergency Signs</h3>
          </div>
          <ul className="text-gray-700 space-y-2 text-sm">
            <li>• Difficulty breathing or choking</li>
            <li>• Severe bleeding or trauma</li>
            <li>• Loss of consciousness</li>
            <li>• Seizures or convulsions</li>
            <li>• Ingestion of toxic substances</li>
            <li>• Severe vomiting or diarrhea</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Emergency;
