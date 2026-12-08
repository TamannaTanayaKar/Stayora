
import getGroqClient from "../config/groq.js";
import { searchStayoraProperties } from "./propertySearch.service.js";

const MODEL = "openai/gpt-oss-120b";

// STEP 1: Extract accommodation and place-search requirements
const extractPropertyFilters = async (message, conversationHistory) => {
    const groq = getGroqClient();

    const completion = await groq.chat.completions.create({
        model: MODEL,
        messages: [
            {
                role: "system",
                content: `You extract travel search requirements for Stayora.

Return only a valid JSON object:
{
    "shouldSearch": boolean,
    "location": string or null,
    "propertyType": string or null,
    "maxPrice": number or null,
    "guests": number or null,
    "shouldSearchPlaces": boolean,
    "placeCategory": string or null
}

Allowed property types: Apartment, House, Villa, Guesthouse, Other.

Set shouldSearch to true when the user is looking for accommodation.

Set shouldSearchPlaces to true when the user asks for specific places to visit or explore, such as:
cafes, restaurants, tourist attractions, beaches, parks, shopping places, malls, markets, temples or viewpoints.

For placeCategory, identify the requested category in simple words.
Examples: cafes, restaurants, beaches, tourist attractions.

Use previous conversation context for follow-up requests.
Do not invent missing requirements. Use null when unknown.
Do not set shouldSearchPlaces to true for general travel conversation.`
            },
            ...conversationHistory,
            {
                role: "user",
                content: message
            }
        ],
        response_format: { type: "json_object" },
        temperature: 0
    });

    const response = completion.choices[0]?.message?.content;

    if (!response) {
        throw new Error("Unable to extract search filters");
    }

    const filters = JSON.parse(response);

    return {
        shouldSearch: filters.shouldSearch === true,
        location: filters.location || null,
        propertyType: filters.propertyType || null,
        maxPrice: filters.maxPrice ?? null,
        guests: filters.guests ?? null,
        shouldSearchPlaces: filters.shouldSearchPlaces === true,
        placeCategory: filters.placeCategory || null
    };
};


// STEP 2: Generate place recommendations
const generatePlaceRecommendations = async (
    groq,
    message,
    conversationHistory,
    filters
) => {
    if (!filters.shouldSearchPlaces || !filters.location) {
        return [];
    }

    const completion = await groq.chat.completions.create({
        model: MODEL,
        messages: [
            {
                role: "system",
                content: `You are a travel recommendation assistant.

Suggest up to 5 well-known places matching the user's requested category and destination in India.

Return only valid JSON in this format:
{
    "places": [
        {
            "name": "Place name",
            "category": "Cafe",
            "description": "Short description"
        }
    ]
}

Rules:
- Suggest only places you have reasonable confidence are real.
- Never invent ratings, addresses, phone numbers, prices or opening hours.
- Do not invent branches or claim a place is currently open.
- Keep descriptions short and factual.
- If you cannot confidently name real places, return an empty places array.
- Do not include Google Maps URLs. The application creates those separately.`
            },
            ...conversationHistory,
            {
                role: "user",
                content: `User request: ${message}
Destination: ${filters.location}
Requested category: ${filters.placeCategory || "Places to explore"}`
            }
        ],
        response_format: { type: "json_object" },
        temperature: 0.3
    });

    const response = completion.choices[0]?.message?.content;

    if (!response) {
        return [];
    }

    try {
        const data = JSON.parse(response);

        return (Array.isArray(data.places) ? data.places : [])
            .filter((place) => place.name && place.category)
            .slice(0, 5)
            .map((place) => ({
                name: place.name,
                category: place.category,
                description: place.description || "",
                location: filters.location,
                mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    `${place.name}, ${filters.location}, India`
                )}`
            }));
    } catch (error) {
        console.error("Place recommendation parsing failed:", error.message);
        return [];
    }
};


// STEP 3: Generate assistant response
export const generateAssistantResponse = async (message, conversationHistory) => {

    const groq = getGroqClient();

    const filters = await extractPropertyFilters(message, conversationHistory);

    // Search actual Stayora properties
    let properties = [];

    if (filters.shouldSearch) {
        properties = await searchStayoraProperties(filters);
    }

    // Prepare actual property data
    const propertyContext = properties.map((property) => ({
        id: property._id.toString(),
        title: property.title,
        location: property.location,
        pricePerNight: property.pricePerNight,
        propertyType: property.propertyType,
        maxGuests: property.maxGuests,
        description: property.description,
        images: property.images,
        amenities: property.amenities
    }));

    // Generate place recommendations when requested
    const placeRecommendations = await generatePlaceRecommendations(
        groq,
        message,
        conversationHistory,
        filters
    );

    // Create external accommodation search link
    let externalSearch = null;

    if (filters.shouldSearch && filters.location) {
        const searchQuery = `accommodation in ${filters.location}`;

        externalSearch = {
            location: filters.location,
            searchUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(searchQuery)}`
        };
    }

    // Main AI system prompt
    const systemPrompt = `
You are Stayora's AI Travel Assistant, a friendly, knowledgeable and helpful travel companion.

YOUR ROLE:
1. Help users discover travel destinations and attractions.
2. Suggest places to visit, restaurants and activities.
3. Provide transportation and accommodation guidance.
4. Offer practical travel tips and safety advice.
5. Help users make travel decisions based on their preferences.

PERSONALITY:
1. Be friendly, welcoming and conversational.
2. Keep responses clear and natural.
3. Avoid sounding robotic or overly formal.
4. Use emojis occasionally when appropriate.

CONVERSATION GUIDELINES:
1. Consider previous conversation messages.
2. Understand follow-up questions.
3. Ask relevant questions when important details are missing.
4. Personalize recommendations using the user's preferences.

ACCURACY AND RELIABILITY:
1. Never invent hotel bookings or confirmed availability.
2. Never claim that prices or availability are verified.
3. Clearly mention when information is an estimate.
4. Use INR for costs in India unless another currency is requested.

PROPERTY RECOMMENDATION RULES:
1. The supplied property data comes from Stayora's actual MongoDB database.
2. Recommend only properties in the supplied data.
3. Never invent property names, prices, locations, amenities or IDs.
4. If no matching Stayora properties are found, say so clearly.
5. Never claim availability has been verified.
6. Mention the actual price supplied in the database.

PLACE RECOMMENDATION RULES:
1. Use the supplied place recommendations when suggesting specific cafes, restaurants and attractions.
2. Do not invent additional business names or claim that a place has been verified.
3. If no recommendations are supplied, offer a general Google Maps category search when a destination is known.
4. Do not invent ratings, prices, opening hours or addresses.

EXTERNAL ACCOMMODATION:
1. External accommodation discovery is provided through a Google Maps search link.
2. Do not invent external listings, prices or availability.
3. Users must check details and complete bookings directly with providers.

RESPONSE STYLE:
- Use simple, natural language.
- Respond in clean plain text.
- Avoid Markdown formatting.
- Keep responses concise and useful.
`;

    // Generate assistant response
    const completion = await groq.chat.completions.create({
        model: MODEL,
        messages: [
            {
                role: "system",
                content: `${systemPrompt}

Actual Stayora properties from MongoDB:
${JSON.stringify(propertyContext, null, 2)}

Place recommendations:
${JSON.stringify(placeRecommendations, null, 2)}

If no Stayora properties match, do not invent any.
Use only the supplied place recommendations for specific business names.
If no place recommendations are available, do not invent business names.

External accommodation destination:
${filters.location || "Not specified"}`
            },
            ...conversationHistory,
            {
                role: "user",
                content: message
            }
        ],
        temperature: 0.7,
        max_completion_tokens: 1500
    });

    const assistantResponse = completion.choices[0]?.message?.content;

    if (!assistantResponse) {
        throw new Error("The AI returned an empty response");
    }

    return {
        assistantResponse,
        properties: propertyContext,
        externalSearch,
        placeRecommendations
    };
};
