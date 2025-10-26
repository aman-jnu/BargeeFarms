import React, { useState } from 'react';
import Map from '../components/Map';
import { COLD_STORAGE_LOCATIONS } from '../constants';
import { ColdStorageLocation } from '../types';
import { Warehouse, Calendar, Scaling, DollarSign } from 'lucide-react';

const ColdStorageMapPage: React.FC = () => {
  const [selectedLocation, setSelectedLocation] = useState<ColdStorageLocation | null>(COLD_STORAGE_LOCATIONS[0]);

  const handleSelectLocation = (location: ColdStorageLocation) => {
    setSelectedLocation(location);
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-brand-dark">Cold Storage Network</h1>
        <p className="text-brand-gray mt-2">Find and rent cold storage facilities to keep your produce fresh.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Map Area */}
        <div className="lg:w-2/3">
          <Map 
            locations={COLD_STORAGE_LOCATIONS} 
            selectedLocation={selectedLocation}
            onSelectLocation={handleSelectLocation} 
          />
        </div>

        {/* Info Panel Area */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24">
            {selectedLocation ? (
              <div>
                <img src={selectedLocation.imageUrl} alt={selectedLocation.name} className="w-full h-48 object-cover rounded-md mb-4"/>
                <h2 className="text-2xl font-bold text-brand-dark mb-2">{selectedLocation.name}</h2>
                <p className="text-brand-gray mb-4">{selectedLocation.address}</p>
                
                <div className="space-y-3 text-sm">
                  <div className="flex items-center">
                    <Warehouse className="w-5 h-5 mr-3 text-brand-green"/>
                    <span>Capacity: <span className="font-semibold">{selectedLocation.capacity}</span></span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-5 h-5 mr-3 text-brand-green"/>
                    <span className={selectedLocation.availability === 'Available' ? 'text-green-600' : 'text-yellow-600'}>
                        Availability: <span className="font-semibold">{selectedLocation.availability}</span>
                    </span>
                  </div>
                   <div className="flex items-center">
                    <DollarSign className="w-5 h-5 mr-3 text-brand-green"/>
                    <span>Price: <span className="font-semibold">₹{selectedLocation.pricePerMonth}/month</span></span>
                  </div>
                </div>

                <button className="w-full bg-brand-green text-white font-bold py-2 px-4 rounded-md hover:bg-brand-dark-green transition-colors duration-300 mt-6">
                  Rent Now
                </button>
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-brand-gray">Select a location on the map to see details.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ColdStorageMapPage;