import React, { useState } from 'react';
import {  useUser } from './hook/useUser';
import { UserProvider } from './context/UserProvider';
import Landing from './components/Landing';
import Header from './components/common/Header';
import ScrollingTicker from './components/common/ScrollingTicker';
import Navigation from './components/common/Navigation';
import HomePage from './components/common/Home';
import Contact from './components/common/Contact';

// Pet Owner Components
import PetCare from './components/petowner/PetCare';
import Products from './components/petowner/Product';
import Emergency from './components/petowner/Emergency';
import Feedback from './components/petowner/Feedback';

// Veterinarian Components
import Profile from './components/veterinarian/Profile';
import Appointments from './components/veterinarian/Appointment';
import CaseStudies from './components/veterinarian/CaseStudies';

// Shelter Components
import AdoptablePets from './components/shelter/AdoptablePet';
import SuccessStories from './components/shelter/SuccessStories';
import Events from './components/shelter/Event';

const MainApp: React.FC = () => {
  const { user } = useUser();
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    if (!user) return null;

    switch (activeTab) {
      case 'home':
        return <HomePage />;
      case 'contact':
        return <Contact />;
      
      // Pet Owner Pages
      case 'pet-care':
        return <PetCare />;
      case 'products':
        return <Products />;
      case 'emergency':
        return <Emergency />;
      case 'feedback':
        return <Feedback />;
      
      // Veterinarian Pages
      case 'profile':
        return <Profile />;
      case 'appointments':
        return <Appointments />;
      case 'case-studies':
        return <CaseStudies />;
      
      // Shelter Pages
      case 'adoptable-pets':
        return <AdoptablePets />;
      case 'success-stories':
        return <SuccessStories />;
      case 'events':
        return <Events />;
      
      default:
        return <HomePage />;
    }
  };

  if (!user) {
    return <Landing />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <ScrollingTicker />
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="container mx-auto px-4 py-8">
        {renderContent()}
      </main>
      
      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-4">© 2025 PetCare Central. All rights reserved.</p>
          <p className="text-gray-400 text-sm">
            Connecting pets, owners, veterinarians, and shelters in one comprehensive platform.
          </p>
        </div>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <UserProvider>
      <MainApp />
    </UserProvider>
  );
};

export default App;