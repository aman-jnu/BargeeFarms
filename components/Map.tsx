
import React from 'react';
import { MapPin } from 'lucide-react';
import { ColdStorageLocation } from '../types';

interface MapProps {
  locations: ColdStorageLocation[];
  onSelectLocation: (location: ColdStorageLocation) => void;
  selectedLocation: ColdStorageLocation | null;
}

const Map: React.FC<MapProps> = ({ locations, onSelectLocation, selectedLocation }) => {
  return (
    <div className="relative w-full h-[600px] bg-gray-200 rounded-lg shadow-lg overflow-hidden border-4 border-white">
      {/* A generic map-like background */}
      <img src="https://www.agunity.com/hubfs/shutterstock_1123927610-1.jpg" alt="Map background" className="absolute inset-0 w-full h-full object-cover opacity-50" />
      <div className="absolute inset-0 bg-blue-500 opacity-20"></div>

      {locations.map((loc) => (
        <div
          key={loc.id}
          className="absolute transform -translate-x-1/2 -translate-y-full cursor-pointer"
          style={{ top: loc.position.top, left: loc.position.left }}
          onClick={() => onSelectLocation(loc)}
        >
          <MapPin
            className={`w-10 h-10 transition-all duration-300 drop-shadow-lg ${
              selectedLocation?.id === loc.id ? 'text-red-500 scale-125' : 'text-brand-dark-green hover:text-red-500'
            }`}
            fill={selectedLocation?.id === loc.id ? '#EF4444' : '#16A34A'}
            strokeWidth={1.5}
            stroke="white"
          />
        </div>
      ))}
    </div>
  );
};

export default Map;
