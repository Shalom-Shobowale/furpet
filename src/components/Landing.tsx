import React, { useState } from "react";
import { motion } from "framer-motion";
import { PawPrint, Heart, Stethoscope, Home } from "lucide-react";
import { useUser } from "../hook/useUser";

const Landing: React.FC = () => {
  const [name, setName] = useState("");
  const [selectedRole, setSelectedRole] = useState<
    "pet-owner" | "veterinarian" | "shelter" | null
  >(null);
  const { setUser, incrementVisitorCount } = useUser();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && selectedRole) {
      setUser({ name: name.trim(), role: selectedRole });
      incrementVisitorCount();
    }
  };

  const roleOptions = [
    {
      id: "pet-owner" as const,
      title: "Pet Owner",
      description: "Get care tips, find products, and access emergency help",
      icon: Heart,
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: "veterinarian" as const,
      title: "Veterinarian",
      description: "Manage your profile, appointments, and case studies",
      icon: Stethoscope,
      color: "from-green-500 to-emerald-500",
    },
    {
      id: "shelter" as const,
      title: "Animal Shelter",
      description: "List pets for adoption and manage events",
      icon: Home,
      color: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl w-full"
      >
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-block p-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-6"
          >
            <PawPrint size={48} className="text-white" />
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Furever Care
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Your comprehensive platform for pet care, veterinary services, and
            animal welfare
          </p>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="bg-white rounded-2xl shadow-2xl p-8 mb-8"
        >
          <div className="mb-8">
            <label
              htmlFor="name"
              className="block text-lg font-semibold text-gray-700 mb-3"
            >
              What's your name?
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-lg"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="mb-8">
            <label className="block text-lg font-semibold text-gray-700 mb-6">
              How would you like to use our platform?
            </label>
            <div className="grid md:grid-cols-3 gap-4">
              {roleOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <motion.div
                    key={option.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`cursor-pointer rounded-xl p-6 border-2 transition-all duration-300 ${
                      selectedRole === option.id
                        ? "border-blue-500 bg-blue-50 shadow-lg"
                        : "border-gray-200 hover:border-gray-300 hover:shadow-md"
                    }`}
                    onClick={() => setSelectedRole(option.id)}
                  >
                    <div
                      className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${option.color} mb-4`}
                    >
                      <Icon size={24} className="text-white" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{option.title}</h3>
                    <p className="text-gray-600 text-sm">
                      {option.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <motion.button
            type="submit"
            disabled={!name.trim() || !selectedRole}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-lg"
          >
            Get Started
          </motion.button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center text-gray-500"
        >
          <p>
            Join thousands of pet lovers, veterinarians, and shelters in our
            community!
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Landing;
