import { generatePropertyDescription, getListingImprovements,getHostingInsights} from "../services/hostCopilot.service.js";
export const generateDescription = async (req, res) => {
    try {
        const { propertyId } = req.body
        const userId = req.userId
        const generatedText = await generatePropertyDescription(
            propertyId,
            userId
        );
        return res.status(200).json({
            success: true,
            message: "Property description generated successfully",
            generatedText
        });
    } catch (error) {
        console.error("Generate Description Error:", error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Failed to generate property description"
        });
    }
}

export const getListingImprovementsController = async (req, res) => {
    try {
        const { propertyId } = req.body;
        const userId = req.userId;

        const assessment = await getListingImprovements(
            propertyId,
            userId
        );

        return res.status(200).json({
            success: true,
            message: "Listing assessment generated successfully",
            assessment
        });

    } catch (error) {
        console.error("Listing Improvement Error:", error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Failed to assess listing"
        });
    }
};

export const hostingInsightsController = async (req, res) => {
    try {
        const userId = req.userId;

        const insights = await getHostingInsights(userId);

        return res.status(200).json({
            success: true,
            message: "Hosting insights generated successfully",
            insights
        });

    } catch (error) {
        console.error("Hosting Insights Error:", error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Failed to generate hosting insights"
        });
    }
};