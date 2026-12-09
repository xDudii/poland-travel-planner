[1mdiff --git a/src/App.jsx b/src/App.jsx[m
[1mindex d8453a3..c6db037 100644[m
[1m--- a/src/App.jsx[m
[1m+++ b/src/App.jsx[m
[36m@@ -2,6 +2,7 @@[m [mimport React, { useState } from 'react';[m
 import Header from './components/Header';[m
 import SearchPanel from './components/SearchPanel';[m
 import MapView from './components/MapView';[m
[32m+[m[32mimport { getCity } from './services/geocoding';[m
 import './App.css';[m
 [m
 [m
[36m@@ -32,14 +33,35 @@[m [mfunction App() {[m
   });[m
 [m
   const [submittedTrip, setSubmittedTrip] = useState(null);[m
[32m+[m[32m  const [isLoading, setIsLoading] = useState(false);[m
[32m+[m
[32m+[m[32m  async function handleSearch(tripData) {[m
[32m+[m[32m    setIsLoading(true);[m
[32m+[m[32m    try {[m
[32m+[m[32m      const startCity = await getCity(tripData.startLocation);[m
[32m+[m[41m    [m
[32m+[m
[32m+[m[32m      if (startCity == null) {[m
[32m+[m[32m        throw new Error('Nie znaleziono miasta początkowego.');[m
[32m+[m[32m      }[m[41m [m
[32m+[m[32m        console.log('Miasto początkowe:', startCity);[m
[32m+[m[41m     [m
[32m+[m[32m    }[m
[32m+[m[32m    catch(error){[m
[32m+[m[32m      console.error('Błąd podczas wyszukiwania.', error);[m
[32m+[m[32m    } finally {[m
[32m+[m[32m      setIsLoading(false);[m
[32m+[m[32m    }[m
[32m+[m[32m      setSubmittedTrip(tripData);[m
[32m+[m[32m  }[m
 [m
   return ([m
     <div className="travel-app">[m
       <Header />[m
 [m
       <main className="main-content">[m
[31m-  [m
[31m-        <SearchPanel formData={formData} setFormData={setFormData} cities={cities} onSearch={setSubmittedTrip} />[m
[32m+[m[32m        {isLoading && <p>Wyszukiwanie trasy...</p>}[m
[32m+[m[32m        <SearchPanel formData={formData} setFormData={setFormData} cities={cities} onSearch={handleSearch} isLoading={isLoading} />[m
         <MapView formData={submittedTrip} cities={cities}  />[m
       </main>[m
 [m
[1mdiff --git a/src/components/SearchPanel.jsx b/src/components/SearchPanel.jsx[m
[1mindex b78f552..72481f4 100644[m
[1m--- a/src/components/SearchPanel.jsx[m
[1m+++ b/src/components/SearchPanel.jsx[m
[36m@@ -1,7 +1,7 @@[m
 import React from 'react';[m
 import './SearchPanel.css';[m
 [m
[31m-function SearchPanel({ formData, setFormData, onSearch  }) {[m
[32m+[m[32mfunction SearchPanel({ formData, setFormData, onSearch, isLoading  }) {[m[41m[m
 [m
 [m
   const handleInputChange = (e) => {[m
[36m@@ -81,7 +81,7 @@[m [mfunction SearchPanel({ formData, setFormData, onSearch  }) {[m
             <option value="bus">Autobus</option>[m
           </select>[m
         </div>[m
[31m-        <button type="submit" className="search-panel__submit-btn">[m
[32m+[m[32m        <button type="submit" className="search-panel__submit-btn" disabled={isLoading}>[m[41m[m
           Szukaj[m
         </button>[m
       </form>[m
[1mdiff --git a/src/services/geocoding.js b/src/services/geocoding.js[m
[1mnew file mode 100644[m
[1mindex 0000000..05a0a82[m
[1m--- /dev/null[m
[1m+++ b/src/services/geocoding.js[m
[36m@@ -0,0 +1,32 @@[m
[32m+[m
[32m+[m[32mexport async function getCity(cityName) {[m
[32m+[m
[32m+[m[32m  try {[m
[32m+[m[32m  const query = encodeURIComponent(cityName);[m
[32m+[m
[32m+[m[32m  const response = await fetch([m
[32m+[m[32m    `https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=pl&limit=1&q=${query}`,[m
[32m+[m
[32m+[m[32m  );[m
[32m+[m
[32m+[m[32m  if (!response.ok) {[m
[32m+[m[32m    throw new Error(`HTTP error: ${response.status}`);[m
[32m+[m[32m  }[m
[32m+[m
[32m+[m[32m  const data = await response.json();[m
[32m+[m
[32m+[m[32m  if (data.length === 0) {[m
[32m+[m[32m    return null;[m
[32m+[m[32m  }[m
[32m+[m
[32m+[m[32m  return {[m
[32m+[m[32m    name: data[0].display_name,[m
[32m+[m[32m    lat: parseFloat(data[0].lat),[m
[32m+[m[32m    lng: parseFloat(data[0].lon)[m
[32m+[m[32m  };[m
[32m+[m[32m} catch (error) {[m
[32m+[m[32m    console.error('Błąd pobierania miasta:', error.message);[m
[32m+[m[32m    throw error;[m
[32m+[m
[32m+[m[32m}}[m
[32m+[m
