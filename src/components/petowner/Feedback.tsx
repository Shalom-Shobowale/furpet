import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Star, Send } from 'lucide-react';

const Feedback: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: 5,
    category: 'general',
    comments: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        rating: 5,
        category: 'general',
        comments: '',
      });
    }, 3000);
  };

  const categories = [
    { value: 'general', label: 'General Feedback' },
    { value: 'products', label: 'Product Quality' },
    { value: 'service', label: 'Customer Service' },
    { value: 'website', label: 'Website Experience' },
    { value: 'suggestion', label: 'Suggestion' },
  ];

  if (submitted) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-center bg-green-50 rounded-xl p-8"
        >
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Send className="text-white" size={24} />
          </div>
          <h3 className="text-2xl font-bold text-green-800 mb-2">Thank You!</h3>
          <p className="text-green-700">
            Your feedback has been received. We appreciate your input!
          </p>
          <p className="text-sm text-green-600 mt-2">
            Note: This is a demo - feedback is not actually saved.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center">
        <MessageSquare size={64} className="mx-auto text-blue-500 mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Share Your Feedback</h2>
        <p className="text-gray-600">Help us improve our services for you and your pets</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-lg p-8"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                Your Name *
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                placeholder="Enter your name"
                required
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-semibold text-gray-700 mb-2">
              Feedback Category
            </label>
            <select
              id="category"
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
            >
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>{cat.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Overall Rating
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setFormData({...formData, rating: star})}
                  className={`p-1 transition-colors ${
                    star <= formData.rating ? 'text-yellow-500' : 'text-gray-300'
                  }`}
                >
                  <Star size={24} className={star <= formData.rating ? 'fill-current' : ''} />
                </button>
              ))}
              <span className="ml-2 text-sm text-gray-600">({formData.rating}/5)</span>
            </div>
          </div>

          <div>
            <label htmlFor="comments" className="block text-sm font-semibold text-gray-700 mb-2">
              Comments *
            </label>
            <textarea
              id="comments"
              value={formData.comments}
              onChange={(e) => setFormData({...formData, comments: e.target.value})}
              rows={6}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors resize-none"
              placeholder="Share your thoughts, suggestions, or experiences..."
              required
            />
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-gradient-to-r from-blue-500 to-green-500 text-white font-semibold py-4 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Submit Feedback
          </motion.button>
        </form>
      </motion.div>

      <div className="bg-blue-50 rounded-xl p-6">
        <h3 className="font-bold text-lg text-blue-800 mb-3">Your Voice Matters!</h3>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="text-blue-700">
            <div className="font-semibold mb-1">Product Feedback</div>
            <div>Help us improve our pet products and services</div>
          </div>
          <div className="text-blue-700">
            <div className="font-semibold mb-1">Service Quality</div>
            <div>Share your experience with our team</div>
          </div>
          <div className="text-blue-700">
            <div className="font-semibold mb-1">Suggestions</div>
            <div>Tell us what features you'd like to see</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feedback;