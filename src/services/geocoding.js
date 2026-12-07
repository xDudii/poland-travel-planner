
export async function getCity(cityName) {

  try {
  const query = encodeURIComponent(cityName);

  const response = await fetch(
    `https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=pl&limit=1&q=${query}`,

  );

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  const data = await response.json();

  if (data.length === 0) {
    return null;
  }

  return {
    name: data[0].display_name,
    lat: parseFloat(data[0].lat),
    lng: parseFloat(data[0].lon)
  };
} catch (error) {
    console.error('Błąd pobierania miasta:', error.message);
    throw error;

}}

