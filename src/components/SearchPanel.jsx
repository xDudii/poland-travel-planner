import React from 'react';
import './SearchPanel.css';
import RouteSummary from './RouteSummary';
import AttractionDetails from './AttractionDetails';
import PlannedAttractions from './PlannedAttractions';

function SearchPanel({ formData, setFormData, onSearch, isLoading, route, startLocation, endLocation, transport , 
  travelDate, returnDate, selectedAttractionFilter, onAttractionFilterChange, selectedAttraction, plannedAttractions, onAddAttraction, onRemoveAttraction, onSelectAttraction }) {


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }
  
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(formData);
  }

  const isAdded = plannedAttractions.some(
  item => item.id === selectedAttraction?.id
);


  return (
    <section className="search-panel">
      <h2 className="search-panel__title">Zaplanuj podróż</h2>
      <form className="search-panel__form" onSubmit={handleSubmit}>
        <div className="search-panel__input-group">
          <label htmlFor="startLocation">Skąd?</label>
          <input
            type="text"
            id="startLocation"
            name="startLocation"
            value={formData.startLocation}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="search-panel__input-group">
          <label htmlFor="endLocation">Dokąd?</label>
          <input
            type="text"
            id="endLocation"
            name="endLocation"
            value={formData.endLocation}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="search-panel__input-group">
          <label htmlFor="travelDate">Data wyjazdu:</label>
          <input
            type="date"
            id="travelDate"
            name="travelDate"
            value={formData.travelDate}
            onChange={handleInputChange}
          />
        </div>
        <div className="search-panel__input-group">
          <label htmlFor="returnDate">Data powrotu:</label>
          <input
            type="date"
            id="returnDate"
            name="returnDate"
            value={formData.returnDate}
            onChange={handleInputChange}
            min={formData.travelDate}
          />
        </div>
        <div className="search-panel__input-group">
          <label htmlFor="transport">Środek transportu:</label>
          <select
            id="transport"
            name="transport"
            value={formData.transport}
            onChange={handleInputChange}
            required
          >
            <option value="">Wybierz</option>
            <option value="all">Wszystkie</option>
            <option value="car">Samochód</option>
            <option value="train">Pociąg</option>
            <option value="bus">Autobus</option>
          </select>
        </div>
        <button type="submit" className="search-panel__submit-btn" disabled={isLoading}>
          Szukaj
        </button>
      </form>

      <div className="search-panel__input-group">
        <label htmlFor="attractionFilter">Filtr atrakcji:</label>

        <select id="attractionFilter" value={selectedAttractionFilter} onChange={(e) => onAttractionFilterChange(e.target.value)}>
          <option value="all">Wszystkie</option>
          <option value="museum">Muzea i galerie</option>
          <option value="historic">Zabytki i pomniki</option>
          <option value="viewpoint">Punkty widokowe</option>
          <option value="entertainment">Atrakcje i rozrywka</option>
          <option value="artwork">Sztuka</option>
          
        </select>
      </div>
      <AttractionDetails   attraction={selectedAttraction} isAdded={isAdded} onAddAttraction={onAddAttraction} />
       <PlannedAttractions attractions={plannedAttractions} onRemoveAttraction={onRemoveAttraction} onSelectAttraction={onSelectAttraction} />
      <RouteSummary route={route} startLocation={startLocation} endLocation={endLocation} transport={transport} travelDate={travelDate} returnDate={returnDate} />
    </section>
  );
}

export default SearchPanel;