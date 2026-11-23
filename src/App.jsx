import React, { useState } from 'react';
import Header from './components/Header';
import SearchPanel from './components/SearchPanel';
import MapView from './components/MapView';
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

  return (
    <div className="travel-app">
      <Header />

      <main className="main-content">
  
        <SearchPanel formData={formData} setFormData={setFormData} cities={cities} onSearch={setSubmittedTrip} />
        <MapView formData={submittedTrip} cities={cities}  />
      </main>

    
    </div>
  );
}

export default App;