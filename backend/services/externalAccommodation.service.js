const NOMINATIM_URL = "https://nominatim.openstreetmap.org/search";

const OVERPASS_SERVERS = [
    "https://maps.vk.com/osm/tools/overpass/api/",
    "https://overpass.private.coffee/api/interpreter"

];

const USER_AGENT = "Stayora/1.0 (contact: kartamannatanaya@gmail.com)";

// STEP 1: Find destination coordinates
const getDestinationCoordinates = async (location) => {
    const url = new URL(NOMINATIM_URL);

    url.searchParams.set("q", `${location}, India`);
    url.searchParams.set("format", "jsonv2");
    url.searchParams.set("limit", "1");
    url.searchParams.set("countrycodes", "in");

    const response = await fetch(url, {
        headers: {
            Accept: "application/json",
            "User-Agent": USER_AGENT
        },
        signal: AbortSignal.timeout(20000)
    });

    if (!response.ok) {
        throw new Error(`Nominatim error: ${response.status}`);
    }

    const data = await response.json();

    if (!data.length) {
        return null;
    }

    return {
        latitude: Number(data[0].lat),
        longitude: Number(data[0].lon)
    };
};


// STEP 2: Search using Overpass with server fallback
const fetchAccommodationData = async (latitude, longitude) => {

    const query = `
        [out:json][timeout:20];

        (
            nwr["tourism"~"^(hotel|guest_house|hostel|motel|apartment|chalet|resort)$"]
            (around:5000,${latitude},${longitude});
        );

        out center tags;
    `;

    for (const server of OVERPASS_SERVERS) {
        try {
            console.log("Trying Overpass server:", server);

            const response = await fetch(server, {
                method: "POST",

                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                    Accept: "application/json",
                    "User-Agent": USER_AGENT
                },

                body: new URLSearchParams({
                    data: query
                }),

                signal: AbortSignal.timeout(30000)
            });

            if (!response.ok) {
                const error = new Error(
                    `Overpass API error: ${response.status}`
                );

                // Try another server for temporary server errors
                if ([502, 503, 504].includes(response.status)) {
                    console.warn(error.message);
                    continue;
                }

                throw error;
            }

            const data = await response.json();

            return data.elements || [];

        } catch (error) {
            console.error(
                "Overpass server failed:",
                error.message
            );

            // Try the next server
        }
    }

    throw new Error("All Overpass servers are currently unavailable");
};


// STEP 3: Format accommodation data
const formatAccommodation = (place) => {
    const tags = place.tags || {};

    const latitude = place.lat ?? place.center?.lat;
    const longitude = place.lon ?? place.center?.lon;

    if (!tags.name || latitude == null || longitude == null) {
        return null;
    }

    return {
        id: `osm-${place.type}-${place.id}`,

        name: tags.name,

        category: tags.tourism || "accommodation",

        address: [
            tags["addr:housenumber"],
            tags["addr:street"],
            tags["addr:suburb"],
            tags["addr:city"] || tags["addr:town"],
            tags["addr:state"]
        ].filter(Boolean).join(", "),

        latitude,
        longitude,

        mapUrl:
            `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=17/${latitude}/${longitude}`,

        website:
            tags.website ||
            tags["contact:website"] ||
            null,

        external: true,

        source: "OpenStreetMap"
    };
};


// STEP 4: Main search function
export const searchExternalAccommodations = async (location) => {

    if (!location || typeof location !== "string") {
        return [];
    }

    try {
        console.log("Searching external stays in:", location);

        // Find destination
        const coordinates = await getDestinationCoordinates(location);

        if (!coordinates) {
            console.log("Destination not found:", location);
            return [];
        }

        console.log("Destination coordinates:", coordinates);

        // Fetch accommodation records
        const elements = await fetchAccommodationData(
            coordinates.latitude,
            coordinates.longitude
        );

        console.log("Raw results received:", elements.length);

        // Format and remove invalid records
        const accommodations = elements
            .map(formatAccommodation)
            .filter(Boolean);

        // Remove duplicates
        const uniqueResults = [
            ...new Map(
                accommodations.map((place) => [
                    `${place.name.toLowerCase()}-${place.latitude}-${place.longitude}`,
                    place
                ])
            ).values()
        ];

        console.log("Final accommodation results:", uniqueResults.length);

        return uniqueResults.slice(0, 30);

    } catch (error) {
        console.error(
            "External accommodation search failed:",
            error.message
        );

        return [];
    }
};
