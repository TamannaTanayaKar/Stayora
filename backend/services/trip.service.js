
import getGroqClient from "../config/groq.js"

const MODEL = "openai/gpt-oss-120b"

export const generateTripPlan = async (tripDetails) => {
    const groq = getGroqClient()

    const start = new Date(tripDetails.startDate)
    const end = new Date(tripDetails.endDate)

    const totalDays = Math.ceil(
        (end - start) / (1000 * 60 * 60 * 24)
    )

    const systemPrompt = `
You are Stayora's AI Travel Planner.

Generate a personalized and practical travel itinerary.

STRICT OUTPUT RULES:
1. Return ONLY valid JSON.
2. Never use Markdown, code fences, bold markers or comments.
3. Use double quotes for every JSON key and string.
4. Do not include trailing commas.
5. Do not include any text before or after the JSON.
6. All costs must be numbers, not strings.
7. All costs must be in INR.
8. Return exactly ${totalDays} daily itinerary entries.
9. Use dates in YYYY-MM-DD format, starting from the provided start date.
10. Keep the total estimated budget within the user's stated budget.

The JSON must follow this exact structure:

{
    "tripSummary": "string",
    "destinationOverview": "string",
    "dailyItinerary": [
        {
            "day": 1,
            "date": "YYYY-MM-DD",
            "morning": "string",
            "afternoon": "string",
            "evening": "string",
            "foodSuggestions": ["string"],
            "estimatedDailyCost": 0
        }
    ],
    "budgetBreakdown": {
        "accommodation": 0,
        "food": 0,
        "transport": 0,
        "activities": 0,
        "miscellaneous": 0,
        "total": 0
    },
    "travelTips": ["string"]
}

IMPORTANT:
- Consider the traveler's interests, budget and travel style.
- Make the itinerary suitable for the actual travel dates.
- Do not recommend routes or activities as confirmed if they may be seasonal or unavailable.
- Do not claim that prices, opening hours or availability are verified.
- Include practical travel and safety tips.
- Make the budget breakdown reasonably consistent with daily costs.
- Never invent exact hotel bookings or transport reservations.
`

    const userPrompt = `
Create a trip itinerary using these details:

${JSON.stringify(tripDetails, null, 2)}

The trip duration is ${totalDays} days.
Return exactly ${totalDays} days in dailyItinerary.
`

    // Try generating the itinerary twice if parsing fails
    for (let attempt = 1; attempt <= 2; attempt++) {
        try {
            const completion = await groq.chat.completions.create({
                model: MODEL,

                messages: [
                    {
                        role: "system",
                        content: systemPrompt
                    },
                    {
                        role: "user",
                        content: userPrompt
                    }
                ],

                temperature: attempt === 1 ? 0.5 : 0.2,
                max_completion_tokens: 6000
            })

            let result = completion.choices[0]?.message?.content

            if (!result) {
                throw new Error("The AI returned an empty response.")
            }

            // Remove accidental Markdown code fences
            result = result
                .replace(/```json/gi, "")
                .replace(/```/g, "")
                .trim()

            // Extract the JSON object
            const firstBrace = result.indexOf("{")
            const lastBrace = result.lastIndexOf("}")

            if (firstBrace === -1 || lastBrace === -1) {
                throw new Error("The AI response does not contain valid JSON.")
            }

            result = result.substring(firstBrace, lastBrace + 1)

            // Remove accidental Markdown bold markers around JSON keys
            result = result.replace(/\*\*(?=")/g, "")
            result = result.replace(/(?<=")\*\*(?=:)/g, "")

            // Parse the JSON
            const itinerary = JSON.parse(result)

            // Validate the required response structure
            if (
                typeof itinerary.tripSummary !== "string" ||
                typeof itinerary.destinationOverview !== "string" ||
                !Array.isArray(itinerary.dailyItinerary) ||
                !itinerary.budgetBreakdown ||
                !Array.isArray(itinerary.travelTips)
            ) {
                throw new Error("The AI returned an incomplete itinerary.")
            }

            if (itinerary.dailyItinerary.length !== totalDays) {
                throw new Error("The AI returned an incorrect number of itinerary days.")
            }

            return itinerary

        } catch (error) {
            console.error(
                `Trip generation attempt ${attempt} failed:`,
                error.message
            )

            if (attempt === 2) {
                throw error
            }
        }
    }
}
