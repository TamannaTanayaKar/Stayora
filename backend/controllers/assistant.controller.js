
import Conversation from "../models/conversation.model.js";
import { generateAssistantResponse } from "../services/assistant.service.js";

// STEP 1: Send a message and generate an AI response
export const sendMessage = async (req, res) => {
    try {
        const { message, conversationId } = req.body;

        if (typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                message: "Please provide a valid message"
            });
        }

        let conversation;

        // STEP 2: Find existing conversation or create a new one
        if (conversationId) {
            conversation = await Conversation.findOne({
                _id: conversationId,
                user: req.userId
            });

            if (!conversation) {
                return res.status(404).json({
                    message: "Conversation not found."
                });
            }
        } else {
            conversation = await Conversation.create({
                user: req.userId,
                messages: []
            });
        }

        // STEP 3: Save user's message
        conversation.messages.push({
            role: "user",
            content: message
        });

        await conversation.save();

        // STEP 4: Prepare conversation history
        const conversationHistory = conversation.messages
            .slice(0, -1)
            .map((chat) => ({
                role: chat.role,
                content: chat.content
            }));

        // STEP 5: Generate AI response and retrieve data
        const {
            assistantResponse,
            properties,
            externalSearch,
            placeRecommendations
        } = await generateAssistantResponse(
            message,
            conversationHistory
        );

        // STEP 6: Save assistant response
        conversation.messages.push({
            role: "assistant",
            content: assistantResponse
        });

        await conversation.save();

        // STEP 7: Send all data to frontend
        return res.status(200).json({
            message: "Response generated successfully",
            conversationId: conversation._id,
            assistantResponse,
            properties,
            externalSearch,
            placeRecommendations,
            conversation
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Unable to process your message."
        });
    }
};


// STEP 8: Get all conversations of the logged-in user
export const getUserConversations = async (req, res) => {
    try {
        const conversations = await Conversation.find({
            user: req.userId
        }).sort({ updatedAt: -1 });

        return res.status(200).json({
            message: "Conversations fetched successfully",
            conversations
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Unable to fetch conversations"
        });
    }
};


// STEP 9: Get a particular conversation
export const getConversationById = async (req, res) => {
    try {
        const { conversationId } = req.params;

        const conversation = await Conversation.findOne({
            _id: conversationId,
            user: req.userId
        });

        if (!conversation) {
            return res.status(404).json({
                message: "Conversation not found."
            });
        }

        return res.status(200).json({
            message: "Conversation fetched successfully",
            conversation
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Unable to fetch conversation."
        });
    }
};
