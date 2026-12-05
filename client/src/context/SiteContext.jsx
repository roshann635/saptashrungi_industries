import { createContext, useContext, useState, useEffect } from 'react';
import { settingsAPI } from '../services/api';

const SiteContext = createContext(null);

export const SiteProvider = ({ children }) => {
  const [settings, setSettings] = useState({
    companyName: 'Saptashrungi Furniture',
    tagline: 'M/S Saptashrungi Industries',
    phone: '+91 9673827073',
    whatsapp: '919673827073',
    email: 'industries.saptashrungi@gmail.com',
    factoryAddress: {
      line1: 'Plot No. L-18/2, In front of Canpack India Ltd',
      line2: 'Waluj MIDC',
      city: 'Aurangabad',
      state: 'Maharashtra',
      pincode: '431136'
    },
    branchAddress: {
      line1: 'Tapasvi Plaza, Mumbai Road',
      line2: 'Near Star Bazar, Akurdi',
      city: 'Pune',
      state: 'Maharashtra'
    },
    businessHours: {
      weekdays: 'Mon - Sat: 9:00 AM - 7:00 PM',
      weekends: 'Sunday: Closed'
    }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const { data } = await settingsAPI.get();
      if (data.data) setSettings(prev => ({ ...prev, ...data.data }));
    } catch (err) {
      console.log('Using default settings');
    } finally {
      setLoading(false);
    }
  };

  const getWhatsAppLink = (message = '') => {
    const phone = settings.whatsapp || '919673827073';
    const text = encodeURIComponent(message);
    return `https://wa.me/${phone}${text ? '?text=' + text : ''}`;
  };

  return (
    <SiteContext.Provider value={{ settings, loading, fetchSettings, getWhatsAppLink }}>
      {children}
    </SiteContext.Provider>
  );
};

export const useSite = () => {
  const context = useContext(SiteContext);
  if (!context) throw new Error('useSite must be used within SiteProvider');
  return context;
};
