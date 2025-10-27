// src/LocationContext.jsx
import { createContext, useState } from "react";

export  const LocationContext = createContext();

export function LocationProvider({ children }) {
    
  const [locationName, setLocationName] = useState("");

  return (
    <LocationContext.Provider value={{ locationName, setLocationName }}>
      {children}
    </LocationContext.Provider>
  );
}
