import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Users, Calendar, Star } from "lucide-react";
import mockData from "../../data/mockData.json";

// ✅ Define the type for success story entries
interface SuccessStory {
  petName: string;
  adopter: string;
  story: string;
  image: string;
  adoptionDate?: string;
  timeAtShelter?: string;
}

const SuccessStories: React.FC = () => {
  // ✅ Cast mockData with type info to prevent TS errors
  const { successStories = [] } = mockData as {
    successStories: SuccessStory[];
  };

  const additionalStories: SuccessStory[] = [
    {
      petName: "Bella",
      adopter: "The Martinez Family",
      story:
        "When we first met Bella, she was so timid and would hide in the corner. But with a little patience and lots of love, she came out of her shell. Now, she greets us every morning at the window, purring and basking in the sun. She's truly become part of our family.",
      image:
        "https://images.pexels.com/photos/1741205/pexels-photo-1741205.jpeg?auto=compress&cs=tinysrgb&w=400",
      adoptionDate: "2024-11-15",
      timeAtShelter: "3 months",
    },
    {
      petName: "Rocky",
      adopter: "John and Lisa Thompson",
      story:
        "Rocky was nervous around other dogs at first, but we could see the gentle soul behind those big brown eyes. After a few weeks and some trail walks, he found his confidence. Now, he’s our favorite hiking buddy — always ready to explore, tail wagging!",
      image:
        "https://images.pexels.com/photos/1390361/pexels-photo-1390361.jpeg?auto=compress&cs=tinysrgb&w=400",
      adoptionDate: "2024-10-22",
      timeAtShelter: "5 months",
    },
    {
      petName: "Whiskers",
      adopter: "Sarah Chen",
      story:
        "I wasn’t sure if I was ready for another pet, but Whiskers changed everything. He’s an older gentleman, but his calm nature and soft purrs bring such peace to my home. Our quiet evenings together are my favorite part of the day.",
      image:
        "https://images.pexels.com/photos/1543793/pexels-photo-1543793.jpeg?auto=compress&cs=tinysrgb&w=400",
      adoptionDate: "2024-12-01",
      timeAtShelter: "8 months",
    },
    {
      petName: "Luna",
      adopter: "The Rodriguez Family",
      story:
        "From the moment Luna ran into our living room, we knew she belonged with us. She’s playful, protective, and absolutely loves the kids. Every day is an adventure with her — whether it’s chasing balls in the yard or snuggling on the couch after bedtime.",
      image:
        "https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg?auto=compress&cs=tinysrgb&w=400",
      adoptionDate: "2024-11-08",
      timeAtShelter: "2 months",
    },
  ];

  const allStories: SuccessStory[] = [...successStories, ...additionalStories];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    rating: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Feedback submitted:", formData);
    // You can add logic to send to backend or show success message here
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <Star size={64} className="mx-auto text-yellow-500 mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Success Stories
        </h2>
        <p className="text-gray-600">
          Celebrating the beautiful bonds between pets and their families
        </p>
      </div>

      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-8 text-center mb-8 w-[90%] mx-auto">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">
          Making Dreams Come True
        </h3>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">247</div>
            <div className="text-sm text-gray-600">Pets Adopted This Year</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">1,203</div>
            <div className="text-sm text-gray-600">Total Adoptions</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-600 mb-2">98%</div>
            <div className="text-sm text-gray-600">Happy Families</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-red-600 mb-2">5</div>
            <div className="text-sm text-gray-600">Years of Service</div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 w-[90%] mx-auto">
        {allStories.map((story, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
          >
            <div className="md:flex">
              <div className="md:w-1/3">
                <img
                  src={story.image}
                  alt={story.petName}
                  className="w-full h-64 md:h-full object-cover"
                />
              </div>
              <div className="md:w-2/3 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Heart className="text-red-500" size={20} />
                  <h3 className="font-bold text-xl text-gray-800">
                    {story.petName}
                  </h3>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <Users className="text-blue-500" size={16} />
                  <span className="font-semibold text-gray-700">
                    Adopted by: {story.adopter}
                  </span>
                </div>

                {story.adoptionDate && (
                  <div className="flex items-center gap-2 mb-3">
                    <Calendar className="text-green-500" size={16} />
                    <span className="text-gray-600">
                      Adopted:{" "}
                      {new Date(story.adoptionDate).toLocaleDateString()}
                    </span>
                  </div>
                )}

                {story.timeAtShelter && (
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                      Time at shelter: {story.timeAtShelter}
                    </span>
                  </div>
                )}

                <p className="text-gray-600 leading-relaxed">{story.story}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-8 w-[90%] mx-auto"
      >
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Share Your Success Story
          </h3>
          <p className="text-gray-600 mb-6">
            Did you adopt a pet from our shelter? We'd love to hear how they're
            doing!
          </p>

          <div className="bg-white shadow-md rounded-xl p-6 max-w-lg w-[90%] mx-auto my-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
              We Value Your Feedback
            </h2>

            <form method="POST" action="https://formspree.io/f/xjkezwro" onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center gap-5">
                <label className="block text-sm font-medium text-gray-700">
                  Name:
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Your full name"
                  aria-required
                />
              </div>

              <div className="flex gap-5 items-center text-sm font-medium text-gray-700">
                <label className="block text-sm font-medium text-gray-700">
                  Email:
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  placeholder="you@example.com"
                  aria-required
                />
              </div>

              <div className="flex items-center gap-5 text-sm font-medium text-gray-700">
                <label className="block text-sm font-medium text-gray-700">
                  Rating:
                </label>
                <select
                  name="rating"
                  required
                  value={formData.rating}
                  onChange={handleChange}
                  className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Choose a rating</option>
                  <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
                  <option value="4">⭐⭐⭐⭐ Good</option>
                  <option value="3">⭐⭐⭐ Average</option>
                  <option value="2">⭐⭐ Poor</option>
                  <option value="1">⭐ Terrible</option>
                </select>
              </div>

              <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <label className="block text-sm font-medium text-gray-700">
                  Feedback:
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Tell us what you think..."
                  aria-required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
              >
                Submit Feedback
              </button>
            </form>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
          >
            Submit Your Story
          </motion.button>
        </div>

        <div className="grid md:grid-cols-3 gap-6 text-center ">
          <div>
            <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
              <Heart size={24} className="text-purple-600" />
            </div>
            <h4 className="font-semibold mb-2">Share Photos</h4>
            <p className="text-sm text-gray-600">
              Send us pictures of your happy pet in their new home
            </p>
          </div>
          <div>
            <div className="bg-pink-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
              <Star size={24} className="text-pink-600" />
            </div>
            <h4 className="font-semibold mb-2">Tell Your Story</h4>
            <p className="text-sm text-gray-600">
              Share how your pet has enriched your family's life
            </p>
          </div>
          <div>
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
              <Users size={24} className="text-blue-600" />
            </div>
            <h4 className="font-semibold mb-2">Inspire Others</h4>
            <p className="text-sm text-gray-600">
              Help encourage more adoptions with your positive experience
            </p>
          </div>
        </div>
      </motion.div>

      <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-8 w-[90%] mx-auto">
        <h3 className="text-xl font-bold text-gray-800 mb-4">
          Recent Updates from Happy Families
        </h3>
        <div className="space-y-4">
          <div className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-sm">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <Heart className="text-green-600" size={20} />
            </div>
            <div>
              <div className="font-semibold text-gray-800 mb-1">
                Max's Family
              </div>
              <p className="text-sm text-gray-600">
                "Max just celebrated his first birthday with us! He's grown so
                much and brings us joy every day. Thank you for helping us find
                our perfect companion!"
              </p>
              <div className="text-xs text-gray-500 mt-2">2 days ago</div>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-sm">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Star className="text-blue-600" size={20} />
            </div>
            <div>
              <div className="font-semibold text-gray-800 mb-1">
                Bella's Mom
              </div>
              <p className="text-sm text-gray-600">
                "Bella has completely transformed from a shy cat to the queen of
                our household. She even gets along with our other pets now!"
              </p>
              <div className="text-xs text-gray-500 mt-2">1 week ago</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessStories;
