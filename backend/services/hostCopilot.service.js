import mongoose from "mongoose";
import Property from "../models/property.model.js";
import Booking from "../models/booking.model.js";
import getGroqClient from "../config/groq.js";

export const getHostProperty = async (propertyId, userId) => {
    if (!mongoose.isObjectIdOrHexString(propertyId)) {
        const error = new Error("Invalid Property ID");
        error.statusCode = 400;
        throw error;
    }

    const property = await Property.findOne({
        _id: propertyId,
        owner: userId
    });

    if (!property) {
        const error = new Error("Property not found or access denied");
        error.statusCode = 404;
        throw error;
    }

    return property;
};


export const generatePropertyDescription = async (propertyId, userId) => {
    const foundProperty = await getHostProperty(propertyId, userId)
    const prompt = `
You are a professional property listing copywriter for Stayora.

Create an attractive, warm and professional property listing using the details below.

Property Title: ${foundProperty.title}
Current Description: ${foundProperty.description}
Location: ${foundProperty.location}
Price Per Night: ${foundProperty.pricePerNight}
Maximum Guests: ${foundProperty.maxGuests}
Property Type: ${foundProperty.propertyType}
Amenities: ${foundProperty.amenities.join(", ")}

Instructions:
1. Start with a catchy, natural property title.
2. Write a welcoming and engaging property description in simple, fluent English.
3. Make it sound like a real host personally describing their property.
4. Naturally mention the location, property type, guest capacity and actual amenities.
5. Do not use Markdown formatting.
6. Do not use hashtags, asterisks, bullet points, numbered lists, or heading symbols.
7. Do not add labels such as "Title:" or "Description:".
8. Separate the title and description with a blank line.
9. Do not invent amenities, facilities or nearby attractions.
10. Keep the description concise, informative and appealing.

Return only the property title followed by the description as plain text.
`;
    const groq = getGroqClient();

    const completion = await groq.chat.completions.create({
        messages: [
            {
                role: "user",
                content: prompt
            }
        ],
        model: "openai/gpt-oss-120b",
        temperature: 0.7
    });
    const generatedText = completion.choices[0].message.content;
    if (!generatedText) {
        throw new Error("AI failed to generate property description");
    }

    return generatedText;
}


export const getListingImprovements = async (propertyId, userId) => {
    const foundProperty = await getHostProperty(propertyId, userId);
    const prompt = `
You are an expert property listing evaluator for an accommodation booking platform.

Your task is to evaluate the quality of a property listing and help the host improve it.

PROPERTY DETAILS:

Title: ${foundProperty.title}
Description: ${foundProperty.description}
Location: ${foundProperty.location}
Price Per Night: ${foundProperty.pricePerNight}
Maximum Guests: ${foundProperty.maxGuests}
Property Type: ${foundProperty.propertyType}
Amenities: ${foundProperty.amenities.join(", ")}

EVALUATION CRITERIA:

Evaluate the listing using these four categories:

1. Title Quality (25% weight)
   - Is the title attractive, clear and informative?
   - Does it communicate the property's identity?

2. Description Quality (35% weight)
   - Is the description clear, engaging and informative?
   - Does it explain the property adequately?

3. Amenities Information (20% weight)
   - Are the available amenities clearly represented?
   - Are the amenities sufficiently highlighted?

4. Listing Completeness (20% weight)
   - Are the available property details sufficient?
   - Are important listing details missing or unclear?

SCORING RULES:

- Give each category a score between 0 and 10.
- Calculate the overall score using the specified category weights.
- Round the overall score to one decimal place.
- Be fair, consistent and constructive.
- Do not award high scores without sufficient supporting information.

RECOMMENDATIONS:

- Identify the strengths of the listing.
- Identify areas that need improvement.
- Provide specific and actionable suggestions.
- Prioritize the most important improvements.
- Never invent property facilities, services or features.
- Do not assume missing information is available.

OUTPUT FORMAT:

Return valid JSON only, without Markdown code fences.

Use this exact structure:

{
  "overallScore": 7.5,
  "rating": "Good",
  "categoryScores": {
    "titleQuality": {
      "score": 8,
      "feedback": "..."
    },
    "descriptionQuality": {
      "score": 7,
      "feedback": "..."
    },
    "amenitiesInformation": {
      "score": 9,
      "feedback": "..."
    },
    "listingCompleteness": {
      "score": 6,
      "feedback": "..."
    }
  },
  "strengths": [
    "..."
  ],
  "areasOfImprovement": [
    "..."
  ],
  "recommendations": [
    "..."
  ]
}

IMPORTANT:
The scores and feedback in the example are placeholders.
Evaluate the actual property details and generate your own scores.
Ensure the JSON is valid and all scores follow the specified weights.
`;
    const groq = getGroqClient();

    const completion = await groq.chat.completions.create({
        messages: [
            {
                role: "user",
                content: prompt
            }
        ],
        model: "openai/gpt-oss-120b",
        temperature: 0.3
    });

    const generatedText = completion.choices[0].message.content;

    const assessment = JSON.parse(generatedText);

    return assessment;
}



export const getHostingInsights = async (userId) => {

    // 1. Fetch all properties owned by the host
    const properties = await Property.find({
        owner: userId
    });

    // 2. Extract property IDs
    const propertyIds = properties.map(property => property._id);

    // 3. Fetch bookings associated with these properties
    const bookings = await Booking.find({
        propertyId: { $in: propertyIds }
    });

    // 4. Calculate booking status counts
    const bookingStatus = {
        Pending: 0,
        Confirmed: 0,
        Completed: 0,
        Cancelled: 0
    };

    bookings.forEach(booking => {
        if (bookingStatus[booking.status] !== undefined) {
            bookingStatus[booking.status]++;
        }
    });

    // 5. Calculate booking value
    const bookingValue = bookings
        .filter(booking =>
            ["Confirmed", "Completed"].includes(booking.status)
        )
        .reduce((total, booking) => total + booking.totalPrice, 0);

    // 6. Calculate monthly booking trends
    const monthlyBookings = {};

    bookings.forEach(booking => {
        const month = new Date(booking.createdAt)
            .toISOString()
            .slice(0, 7);

        monthlyBookings[month] = (monthlyBookings[month] || 0) + 1;
    });

    const monthlyTrend = Object.entries(monthlyBookings)
        .sort(([monthA], [monthB]) => monthA.localeCompare(monthB))
        .map(([month, count]) => ({
            month,
            bookings: count
        }));

    // 7. Calculate property-wise performance
    const propertyPerformance = properties.map(property => {

        const propertyBookings = bookings.filter(
            booking => booking.propertyId.toString() === property._id.toString()
        );

        const propertyBookingValue = propertyBookings
            .filter(booking =>
                ["Confirmed", "Completed"].includes(booking.status)
            )
            .reduce((total, booking) => total + booking.totalPrice, 0);

        return {
            propertyId: property._id,
            propertyTitle: property.title,
            totalBookings: propertyBookings.length,
            bookingValue: propertyBookingValue
        };
    });

    // 8. Prepare statistics
    const statistics = {
        totalProperties: properties.length,
        totalBookings: bookings.length,
        bookingValue,
        bookingStatus,
        monthlyTrend,
        propertyPerformance
    };

    // 9. Prepare AI prompt
    const prompt = `
You are an AI hosting business analyst for Stayora,
an accommodation booking platform.

Analyse the following actual hosting statistics:

${JSON.stringify(statistics, null, 2)}

Your tasks:
1. Summarise the host's overall booking performance.
2. Identify meaningful trends in monthly bookings.
3. Identify properties with higher and lower booking activity.
4. Explain the booking status distribution.
5. Suggest practical ways to improve hosting performance.
6. Provide actionable recommendations based only on the supplied data.

Important rules:
- Do not invent statistics or booking information.
- Do not claim that booking value represents money actually collected.
- Do not claim occupancy rates because occupancy has not been calculated.
- Do not make unsupported predictions.
- If there is insufficient data, clearly mention that.
- Keep recommendations constructive and specific.

Return valid JSON only, without Markdown code fences.

Use this structure:

{
    "summary": "...",
    "observations": [
        "..."
    ],
    "recommendations": [
        "..."
    ]
}
`;

    // 10. Send statistics to Groq
    const groq = getGroqClient();

    const completion = await groq.chat.completions.create({
        messages: [
            {
                role: "user",
                content: prompt
            }
        ],
        model: "openai/gpt-oss-120b",
        temperature: 0.3
    });

    // 11. Extract and parse AI response
    const generatedText = completion.choices[0].message.content;

    if (!generatedText) {
        throw new Error("AI failed to generate hosting insights");
    }

    const aiInsights = JSON.parse(generatedText);

    // 12. Return statistics and AI insights
    return {
        statistics,
        aiInsights
    };
};
