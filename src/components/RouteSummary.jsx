import React from "react";

function RouteSummary({ route }) {
    if (!route) return null;

    const distanceKm = (route.distance / 1000);
    const durationMin = Math.round(route.duration / 60);

    const hours = Math.floor(durationMin / 60);
    const minutes = durationMin % 60;

    return (
        <div className="route-summary">
            <h3>Podsumowanie trasy</h3>
            <p>Dystans: {distanceKm.toFixed(1)} km</p>
            <p>Czas podróży: {hours} h {minutes} min.</p>
        </div>
    );

}

export default RouteSummary;