import './MapView.css';
import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMapEvents, Marker, Polyline, useMap } from 'react-leaflet';

function UserMarker() {
  const [position, setPosition] = useState(null);

  useMapEvents({
    click: (event) => {
      setPosition(event.latlng);
    },
  });


  if (!position) return null;

  return (
    <Marker
      position={position}
      draggable={true}
      eventHandlers={{
        dragend: (event) => {
          const newPos = event.target.getLatLng();
          setPosition(newPos);
        },
      }}
    >
  
      <Popup>
        <div>
          <h3>Współrzędne</h3>
          <p>{position.lat.toFixed(5)}</p>
          <p>{position.lng.toFixed(5)}</p>
        </div>
      </Popup>
    </Marker>
  );
}

  function FitBounds({startCity, endCity})  {
    const map = useMap();

    useEffect(() => {
      map.fitBounds(
        [[startCity.lat, startCity.lng], [endCity.lat, endCity.lng]], { padding: [50, 50], animate: true });
    }, [startCity, endCity, map]);
    return null;
  }


function MapView({ formData}) {
  const startCity = formData?.startCity ?? null;

const endCity = formData?.endCity ?? null;

  const route = formData?.route?.geometry?.coordinates?? null;
  const routeLatLngs = route ? route.map(([lng, lat]) => [lat, lng]) : null;

  return (
    <div className="map-view">
      <MapContainer center={[52.0, 19.0]} zoom={6} scrollWheelZoom>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {startCity && (
          <CircleMarker center={[startCity.lat, startCity.lng]} radius={10} color="blue">
            <Popup>Start: {formData.startLocation}</Popup>
          </CircleMarker>
        )}
        {endCity && (
          <CircleMarker center={[endCity.lat, endCity.lng]} radius={10} color="red">
            <Popup>End: {formData.endLocation}</Popup>
          </CircleMarker>
        )}
        {startCity && endCity && routeLatLngs && (
          <>
          <Polyline positions={routeLatLngs} color="green" />
          <FitBounds startCity={startCity} endCity={endCity} />
          </>
        )}
        <UserMarker></UserMarker>
      </MapContainer>
    </div>
  );
}
  
export default MapView;