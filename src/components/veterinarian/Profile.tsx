import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Phone, Award, Clock, Save } from "lucide-react";
import mockData from "../../data/mockData.json";

const Profile = () => {
  const [profile, setProfile] = useState(mockData.veterinarians[0]);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...profile });

  const handleSave = () => {
    setProfile({ ...formData });
    setIsEditing(false);
    alert("Profile updated successfully! (Demo - changes are not saved)");
  };

  const handleCancel = () => {
    setFormData({ ...profile });
    setIsEditing(false);
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Veterinarian Profile
        </h2>
        <p className="text-gray-600">
          Manage your professional information and availability
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 w-[90%] mx-auto">
        <div className="lg:col-span-1">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl shadow-lg p-6 text-center"
          >
            <div className="relative mb-6">
              <img
                src={profile.image}
                alt={profile.name}
                className="w-32 h-32 rounded-full mx-auto object-cover shadow-lg"
              />
              <div className="absolute bottom-0 right-1/2 transform translate-x-12 bg-green-500 w-6 h-6 rounded-full border-4 border-white"></div>
            </div>

            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              {profile.name}
            </h3>
            <p className="text-blue-600 font-semibold mb-4">
              {profile.specialization}
            </p>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-center gap-2 text-gray-600">
                <Award size={16} />
                <span>{profile.experience} Experience</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-gray-600">
                <Clock size={16} />
                <span>Available Today</span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsEditing(!isEditing)}
              className="mt-6 bg-gradient-to-r from-blue-500 to-green-500 text-white px-6 py-2 rounded-lg font-semibold  transition-colors w-full"
            >
              {isEditing ? "Cancel Edit" : "Edit Profile"}
            </motion.button>
          </motion.div>
        </div>

        <div className="lg:col-span-2 ">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            {isEditing ? (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-800 mb-6">
                  Edit Profile Information
                </h3>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Specialization
                    </label>
                    <input
                      type="text"
                      value={formData.specialization}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          specialization: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Contact Number
                    </label>
                    <input
                      type="tel"
                      value={formData.contact}
                      onChange={(e) =>
                        setFormData({ ...formData, contact: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Experience
                    </label>
                    <input
                      type="text"
                      value={formData.experience}
                      onChange={(e) =>
                        setFormData({ ...formData, experience: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSave}
                    className="flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors"
                  >
                    <Save size={18} />
                    Save Changes
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCancel}
                    className="bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
                  >
                    Cancel
                  </motion.button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-800 mb-6">
                  Professional Information
                </h3>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <User className="text-blue-500" size={20} />
                      <div>
                        <div className="text-sm text-gray-500">Full Name</div>
                        <div className="font-semibold">{profile.name}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Award className="text-green-500" size={20} />
                      <div>
                        <div className="text-sm text-gray-500">
                          Specialization
                        </div>
                        <div className="font-semibold">
                          {profile.specialization}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Clock className="text-purple-500" size={20} />
                      <div>
                        <div className="text-sm text-gray-500">Experience</div>
                        <div className="font-semibold">
                          {profile.experience}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Phone className="text-orange-500" size={20} />
                      <div>
                        <div className="text-sm text-gray-500">Contact</div>
                        <div className="font-semibold">{profile.contact}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Mail className="text-red-500" size={20} />
                      <div>
                        <div className="text-sm text-gray-500">Email</div>
                        <div className="font-semibold">{profile.email}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8 w-[90%] mx-auto">
        <h3 className="text-xl font-bold text-gray-800 mb-4">
          Professional Stats
        </h3>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">156</div>
            <div className="text-sm text-gray-600">Appointments This Month</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">4.9</div>
            <div className="text-sm text-gray-600">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600">3</div>
            <div className="text-sm text-gray-600">Years on Platform</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600">98%</div>
            <div className="text-sm text-gray-600">Client Satisfaction</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
