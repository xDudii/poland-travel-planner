import React, { useState } from 'react';
import Header from './components/Header';
import SearchPanel from './components/SearchPanel';
import MapView from './components/MapView';
import { getCity } from './services/geocoding';
import './App.css';


const cities = {
  rzeszow: {
    name: 'Rzeszów',
    lat: 50.0412,
    lng: 21.9991
  },
  krakow: {
    name: 'Kraków',
    lat: 50.0647,
    lng: 19.9450
  }
};

function App() {


    const [formData, setFormData] = useState({
    startLocation: '',
    endLocation: '',
    travelDate: '',
    returnDate: '',
    transport: '',

    
  });

  const [submittedTrip, setSubmittedTrip] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSearch(tripData) {
    setIsLoading(true);
    try {
      const startCity = await getCity(tripData.startLocation);

      if (startCity == null) {
        throw new Error('Nie znaleziono miasta początkowego.');
      } 
        console.log('Miasto początkowe:', startCity);

      await new Promise(resolve => setTimeout(resolve, 1100));

      const endCity = await getCity(tripData.endLocation);

        if (endCity == null) {
          throw new Error('Nie znaleziono miasta docelowego.');
        }
        console.log('Miasto docelowe:', endCity);
        setSubmittedTrip({ ...tripData, startCity, endCity });

    }
    catch(error){
      console.error('Błąd podczas wyszukiwania.', error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="travel-app">
      <Header />

      <main className="main-content">
        {isLoading && <p>Wyszukiwanie trasy...</p>}
        <SearchPanel formData={formData} setFormData={setFormData} cities={cities} onSearch={handleSearch} isLoading={isLoading} />
        <MapView formData={submittedTrip}  />
      </main>

    
    </div>
  );
}

export default App;