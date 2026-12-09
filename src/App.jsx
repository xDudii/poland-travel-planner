import React, { useState } from 'react';
import Header from './components/Header';
import SearchPanel from './components/SearchPanel';
import MapView from './components/MapView';
import { getCity } from './services/geocoding';
import { getRoute } from './services/routing';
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

        setSubmittedTrip({ ...tripData, startCity, endCity, route: route.routes[0] });


    }
    catch(error){
      setSearchError(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="travel-app">
      <Header />

      <main className="main-content">
        {isLoading && <p>Wyszukiwanie trasy...</p>} 
        {searchError && <p>{searchError}</p>}
        <SearchPanel formData={formData} setFormData={setFormData} onSearch={handleSearch} 
        isLoading={isLoading} route={submittedTrip?.route} startLocation={submittedTrip?.startLocation}
        endLocation={submittedTrip?.endLocation} transport={submittedTrip?.transport} 
        />
        <MapView formData={submittedTrip}  />
      </main>

    
    </div>
  );
}

export default App;