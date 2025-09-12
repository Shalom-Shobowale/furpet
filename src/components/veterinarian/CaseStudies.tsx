import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Calendar, User, Tag, Search, Filter } from 'lucide-react';

const CaseStudies: React.FC = () => {
  const [selectedCase, setSelectedCase] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const caseStudies = [
    {
      id: 1,
      title: 'Successful Hip Dysplasia Surgery',
      patient: 'Max (Golden Retriever, 5 years)',
      date: '2024-12-15',
      category: 'Surgery',
      status: 'Completed',
      summary: 'Complex hip replacement surgery for a 5-year-old Golden Retriever with severe hip dysplasia.',
      details: 'Patient presented with severe mobility issues due to bilateral hip dysplasia. After thorough examination and X-rays, we proceeded with total hip replacement surgery. The procedure was successful, and the patient recovered fully within 8 weeks with proper physiotherapy.',
      outcome: 'Full recovery with restored mobility and pain relief.',
      image: 'https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 2,
      title: 'Feline Diabetes Management',
      patient: 'Luna (Persian Cat, 8 years)',
      date: '2024-12-10',
      category: 'Internal Medicine',
      status: 'Ongoing',
      summary: 'Comprehensive diabetes management program for an 8-year-old Persian cat.',
      details: 'Patient diagnosed with diabetes mellitus. Implemented insulin therapy with dietary modifications and regular glucose monitoring. Owner education was crucial for successful management.',
      outcome: 'Blood glucose levels stabilized, patient showing improved energy and appetite.',
      image: 'https://images.pexels.com/photos/1741205/pexels-photo-1741205.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 3,
      title: 'Emergency Toxin Ingestion Treatment',
      patient: 'Charlie (Beagle, 3 years)',
      date: '2024-12-05',
      category: 'Emergency',
      status: 'Completed',
      summary: 'Emergency treatment for chocolate toxicity in a 3-year-old Beagle.',
      details: 'Patient brought in after ingesting dark chocolate. Immediate treatment included induced vomiting, activated charcoal administration, and IV fluids. Close monitoring for 24 hours.',
      outcome: 'Complete recovery with no lasting effects from toxin exposure.',
      image: 'https://images.pexels.com/photos/1390361/pexels-photo-1390361.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 4,
      title: 'Preventive Dental Care Program',
      patient: 'Buddy (Mixed Breed, 6 years)',
      date: '2024-11-28',
      category: 'Preventive Care',
      status: 'Completed',
      summary: 'Comprehensive dental cleaning and preventive care for a 6-year-old mixed breed.',
      details: 'Routine dental examination revealed early stage periodontal disease. Performed professional cleaning, tooth extraction of one damaged tooth, and provided owner education on dental care.',
      outcome: 'Improved oral health with established home care routine.',
      image: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const categories = ['all', 'Surgery', 'Internal Medicine', 'Emergency', 'Preventive Care'];

  const filteredCases = caseStudies.filter(caseStudy => {
    const matchesSearch = caseStudy.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         caseStudy.patient.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || caseStudy.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 ">
      <div className="text-center">
        <FileText size={64} className="mx-auto text-blue-500 mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Case Studies</h2>
        <p className="text-gray-600">Document and share your veterinary expertise</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8 w-[90%] mx-auto">
        <div className="relative flex-1">
          <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search cases..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors "
          />
        </div>
        
        <div className="relative">
          <Filter size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="pl-10 pr-8 py-3 border border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors appearance-none bg-white"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 w-[90%] mx-auto">
        {filteredCases.map((caseStudy, index) => (
          <motion.div
            key={caseStudy.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden cursor-pointer"
            onClick={() => setSelectedCase(selectedCase === caseStudy.id ? null : caseStudy.id)}
          >
            <div className="relative h-48">
              <img
                src={caseStudy.image}
                alt={caseStudy.patient}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4">
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  caseStudy.status === 'Completed' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {caseStudy.status}
                </span>
              </div>
            </div>
            
            <div className="p-6 ">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-bold text-lg text-gray-800">{caseStudy.title}</h3>
              </div>
              
              <div className="flex items-center gap-2 mb-2 text-sm text-gray-600">
                <User size={16} />
                <span>{caseStudy.patient}</span>
              </div>
              
              <div className="flex items-center gap-2 mb-2 text-sm text-gray-600">
                <Calendar size={16} />
                <span>{new Date(caseStudy.date).toLocaleDateString()}</span>
              </div>
              
              <div className="flex items-center gap-2 mb-4 text-sm text-gray-600">
                <Tag size={16} />
                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                  {caseStudy.category}
                </span>
              </div>
              
              <p className="text-gray-600 mb-4">{caseStudy.summary}</p>
              
              {selectedCase === caseStudy.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="border-t pt-4 space-y-4"
                >
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Case Details:</h4>
                    <p className="text-gray-600 text-sm">{caseStudy.details}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Outcome:</h4>
                    <p className="text-green-700 text-sm font-medium">{caseStudy.outcome}</p>
                  </div>
                </motion.div>
              )}
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="text-blue-600 hover:text-blue-800 font-semibold text-sm"
              >
                {selectedCase === caseStudy.id ? 'Show Less' : 'Read More'}
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredCases.length === 0 && (
        <div className="text-center py-12">
          <FileText size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-500">No case studies found matching your criteria.</p>
        </div>
      )}

      <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-8 w-[90%] mx-auto">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Case Study Statistics</h3>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">{caseStudies.length}</div>
            <div className="text-sm text-gray-600">Total Cases</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">
              {caseStudies.filter(c => c.status === 'Completed').length}
            </div>
            <div className="text-sm text-gray-600">Completed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-600">
              {caseStudies.filter(c => c.status === 'Ongoing').length}
            </div>
            <div className="text-sm text-gray-600">Ongoing</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600">95%</div>
            <div className="text-sm text-gray-600">Success Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudies;