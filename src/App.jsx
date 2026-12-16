import React, { useState } from 'react';
import Header from './components/Header';
import SearchPanel from './components/SearchPanel';
import MapView from './components/MapView';
import { getCity } from './services/geocoding';
import { getRoute } from './services/routing';
import {getAttractions} from './services/attractions';
import './App.css';



function App() {


    const [formData, setFormData] = useState({
    startLocation: '',
    endLocation: '',
    travelDate: '',
    returnDate: '',
    transport: '',

    
  });
  const [searchError, setSearchError] = useState(null);
  const [submittedTrip, setSubmittedTrip] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedAttractionFilter, setSelectedAttractionFilter] = useState('all');
  const [selectedAttraction, setSelectedAttraction] = useState(null);
  const [plannedAttractions, setPlannedAttractions] = useState([]);
  

  async function handleSearch(tripData) {
    if (isLoading) return; 
    setIsLoading(true);
    setSearchError(null);
    try {
      const startCity = await getCity(tripData.startLocation);

      if (startCity == null) {
        throw new Error('Nie znaleziono miasta początkowego.');
      } 
       
      await new Promise(resolve => setTimeout(resolve, 1100));
      const endCity = await getCity(tripData.endLocation);

        if (endCity == null) {
          throw new Error('Nie znaleziono miasta docelowego.');
        }

        const route = await getRoute(startCity, endCity);
        let attractions = [];
        try {
            attractions = await getAttractions(endCity);

        const categories = [...new Set(
            attractions.map(item => item.category)
          )];

 

          } catch (error) {
    
          }
        setSelectedAttraction(null);
        setSubmittedTrip({ ...tripData, startCity, endCity, route: route.routes[0], attractions });


    }
    catch(error){
      setSearchError(error.message);
    } finally {
      setIsLoading(false);
    }
  }


      function handleAddAttraction(attraction) {
      setPlannedAttractions(prev => {
        const alreadyAdded = prev.some(
          item => item.id === attraction.id
        );

        if (alreadyAdded) {
          return prev;
        }

        return [...prev, attraction];
      });
    }

    function handleRemoveAttraction(attractionId) {
      setPlannedAttractions(prev =>
        prev.filter(item => item.id !== attractionId)
      );
    }

  return (
    <div className="travel-app">
      <Header />

      <main className="main-content">
        {isLoading && <p>Wyszukiwanie trasy...</p>} 
        {searchError && <p>{searchError}</p>}
        <SearchPanel formData={formData} setFormData={setFormData} onSearch={handleSearch} 
        isLoading={isLoading} route={submittedTrip?.route} startLocation={submittedTrip?.startLocation}
        endLocation={submittedTrip?.endLocation} transport={submittedTrip?.transport} travelDate={submittedTrip?.travelDate} 
        returnDate={submittedTrip?.returnDate} selectedAttractionFilter={selectedAttractionFilter} 
        onAttractionFilterChange={setSelectedAttractionFilter} selectedAttraction={selectedAttraction} 
        plannedAttractions={plannedAttractions}
        onAddAttraction={handleAddAttraction}
        onRemoveAttraction={handleRemoveAttraction}
        onSelectAttraction={setSelectedAttraction}
        />
  
        <MapView formData={submittedTrip} selectedAttractionFilter={selectedAttractionFilter} onAttractionSelect={setSelectedAttraction}  />
      </main>

    
    </div>
  );
}

export default App;