export async function getAttractions(city) {
    const apiKey = import.meta.env.VITE_OVERPASS_API_KEY;

    if (!apiKey) {
        throw new Error('Brak klucza Overpass API.');
    }




    const query = `
        [out:json][timeout:25];
        (
        nwr(around:5000,${city.lat},${city.lng})
            ["tourism"~"^(attraction|museum|viewpoint|gallery|zoo|theme_park)$"];

        nwr(around:5000,${city.lat},${city.lng})
            ["historic"~"^(castle|monument|memorial)$"];
        );
        out center;
        `;
            const response = await fetch(`https://api.overpass.ch/v1/${apiKey}/interpreter`, {
                method: 'POST',
                body: new URLSearchParams({ data: query })
            });
    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }
    const data = await response.json();
  
const attractions = data.elements
  .map(item => {
    const lat = item.lat ?? item.center?.lat;
    const lon = item.lon ?? item.center?.lon;
    const tags = item.tags ?? {};

    const streetAddress = [
    tags['addr:street'],
    tags['addr:housenumber']
    ].filter(Boolean).join(' ');

    const addressParts = [
        streetAddress,
        tags['addr:postcode'],
        tags['addr:city']
        ].filter(Boolean);

const address = tags['addr:full'] ?? (
  addressParts.length ? addressParts.join(', ') : undefined
);

    return {
      id: `${item.type}-${item.id}`,
      type: item.type,
      name:tags?.name,
      category: tags?.tourism ?? tags?.historic ?? 'Inne',
      lat: lat,
      lng: lon,
      address: address,
      description: tags['description:pl'] ?? tags.description ?? tags['description:en'],
      website: tags.website ?? tags['contact:website'],
      openingHours: tags.opening_hours,
      phone: tags.phone ?? tags['contact:phone'],


    };
  })
  .filter(attraction => {
    return Boolean(attraction.name)
      && Number.isFinite(attraction.lat)
      && Number.isFinite(attraction.lng);
  });

return attractions;


    


  


}

