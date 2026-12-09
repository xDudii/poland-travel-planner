export async function getAttractions(city) {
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
            const response = await fetch('https://overpass.private.coffee/api/interpreter', {
                method: 'POST',
                body: new URLSearchParams({ data: query })
            });
    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }
    // const data = await response.json();
    // return data.elements;

    const responseText = await response.text();

        console.log('HTTP status:', response.status);
        console.log('Content-Type:', response.headers.get('content-type'));
        console.log('Pełna odpowiedź Overpass:', responseText);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        let data;

        try {
            data = JSON.parse(responseText);
        } catch (error) {
            throw new Error('Overpass zwrócił odpowiedź inną niż JSON.');
        }

        return data.elements;
}

