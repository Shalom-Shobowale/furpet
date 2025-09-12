import React from 'react';
import { useUser } from '../../hook/useUser';
import { Home, Heart, ShoppingBag, Phone, User, Calendar, Stethoscope, MapPin } from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange }) => {
  const { user } = useUser();

  const getMenuItems = () => {
    if (!user) return [];

    switch (user.role) {
      case 'pet-owner':
        return [
          { id: 'home', label: 'Home', icon: Home },
          { id: 'pet-care', label: 'Pet Care', icon: Heart },
          { id: 'products', label: 'Products', icon: ShoppingBag },
          { id: 'emergency', label: 'Emergency', icon: Phone },
          { id: 'feedback', label: 'Feedback', icon: User },
          { id: 'contact', label: 'Contact', icon: MapPin },
        ];
      case 'veterinarian':
        return [
          { id: 'home', label: 'Home', icon: Home },
          { id: 'profile', label: 'Profile', icon: User },
          { id: 'appointments', label: 'Appointments', icon: Calendar },
          { id: 'case-studies', label: 'Case Studies', icon: Stethoscope },
          { id: 'contact', label: 'Contact', icon: MapPin },
        ];
      case 'shelter':
        return [
          { id: 'home', label: 'Home', icon: Home },
          { id: 'adoptable-pets', label: 'Adoptable Pets', icon: Heart },
          { id: 'success-stories', label: 'Success Stories', icon: User },
          { id: 'events', label: 'Events', icon: Calendar },
          { id: 'contact', label: 'Contact', icon: MapPin },
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  return (
    <nav className="bg-white shadow-md border-b mx-auto ">
      <div className="container mx-auto w-[90%] ">
        <div className="flex flex-wrap gap-2 py-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 ${
                  activeTab === item.id
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon size={18} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;