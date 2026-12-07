export async function getRoute(startCity, endCity) {
    try{
        const query = `${startCity.lng},${startCity.lat};${endCity.lng},${endCity.lat}`;
        const response = await fetch(
            `https://router.project-osrm.org/route/v1/driving/${query}?overview=full&geometries=geojson`
        );

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();
        if (data.code !== 'Ok' || !data.routes?.length) {
            throw new Error('Nie udało się wyznaczyć trasy.');
        }
        return data;
    }
    catch (error) {
        console.error('Błąd podczas pobierania trasy.', error);
        throw error;
    }
}