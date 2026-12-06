import Conversation from "../models/conversation.model.js"
import { generateAssistantResponse } from "../services/assistant.service.js"
export const sendMessage = async (req, res) => {
    try {
        const { message, conversationId } = req.body
        if (typeof message !== "string" || !message.trim()) {
            return res.status(400).json({ message: "Please provide a valid message" })
        }
        let conversation
        if (conversationId) {
            conversation = await Conversation.findOne({
                _id: conversationId,
                user: req.userId
            })
            if (!conversation) {
                return res.status(404).json({
                    message: "Conversation not found."
                })
            }
        }
        else {
            conversation = await Conversation.create({
                user: req.userId,
                messages: []
            })
        }
        conversation.messages.push({
            role: "user",
            content: message
        })
        await conversation.save()
        const conversationHistory = conversation.messages.slice(0, -1).map((chat) => ({
            role: chat.role,
            content: chat.content
        }))
        const assistantResponse = await generateAssistantResponse(message, conversationHistory)
        conversation.messages.push({
            role: "assistant",
            content: assistantResponse
        })
        await conversation.save()
        return res.status(200).json({
            message: "Response generated successfully",
            conversationId: conversation._id,
            assistantResponse,
            conversation
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "Unable to process your message."
        })
    }
}


export const getUserConversations = async (req, res) => {
    try {
        const conversations = await Conversation.find({
            user: req.userId
        }).sort({ updatedAt: -1 })

        return res.status(200).json({
            message: "Conversations fetched successfully",
            conversations
        })
    }
    catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "Unable to fetch conversations"
        })
    }
}

export const getConversationById = async (req, res) => {
    try {
        const { conversationId } = req.params
        const conversation = await Conversation.findOne({
            _id: conversationId,
            user: req.userId
        })
        if (!conversation) {
            return res.status(404).json({
                message: "Conversation not found."
            })
        }
        return res.status(200).json({
            message: "Conversation fetched successfully",
            conversation
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "Unable to fetch conversation."
        })
    }
}