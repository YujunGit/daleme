import React, { createContext, useContext, useState, useEffect } from 'react';

interface CityContextType {
  city: string;
  setCity: (city: string) => void;
}

const CityContext = createContext<CityContextType | undefined>(undefined);

export const CityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [city, setCity] = useState<string>('上海'); // Default

  useEffect(() => {
    // Simulating geolocation or simple logic
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (_position) => {
            // In a real app, reverse geocode coordinates here. 
            // Mocking dynamic location for now.
            // setCity('杭州'); 
        },
        (err) => {
          console.log("Geo permission denied or failed, using default.");
        }
      );
    }
  }, []);

  return (
    <CityContext.Provider value={{ city, setCity }}>
      {children}
    </CityContext.Provider>
  );
};

export const useCity = () => {
  const context = useContext(CityContext);
  if (!context) throw new Error('useCity must be used within a CityProvider');
  return context;
};
