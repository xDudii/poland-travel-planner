import React from "react";
import './RouteSummary.css';
function RouteSummary({ route, startLocation, endLocation, transport , travelDate, returnDate }) {
    if (!route) return null;

    const distanceKm = (route.distance / 1000);
    const durationMin = Math.round(route.duration / 60);
    const hours = Math.floor(durationMin / 60);
    const minutes = durationMin % 60;
  

    const transportNames = {
        all: 'Wszystkie',
        car: 'Samochód',
        train: 'Pociąg',
        bus: 'Autobus'
    }

    function formatDate(date) {
    if (!date) return null;

    const [year, month, day] = date.split('-');
    return `${day}.${month}.${year}`;
}



    return (
        <div className="route-summary">
            <h3>Podsumowanie trasy</h3>
                <p>{startLocation} → {endLocation}</p>
            <div className="route-summary__date">
                {travelDate && <p><img src="/travel-date.svg" alt="Data wyjazdu" /> Wyjazd: {formatDate(travelDate)}</p>}
                 {returnDate && <p><img src="/return-date.svg" alt="Data powrotu" /> Powrót: {formatDate(returnDate)}</p>}
             </div>
            <div className="route-summary__details">
               <div className="route-summary__distance">
                    <h4> <img src="/distance.svg" alt="Dystans" /> Dystans:</h4>
                    <p>{distanceKm.toFixed(1)} km</p>
                </div>
                <div className="route-summary__duration">
                    <h4> <img src="/clock.svg" alt="Czas podróży" />Czas jazdy:</h4>
                    <p>{hours} h {minutes} min.</p>
                </div>
            </div>
            <p>Filtr Transportu: {transportNames[transport]}</p>
          

        </div>
    );

}

export default RouteSummary;