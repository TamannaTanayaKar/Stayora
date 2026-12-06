import mongoose from 'mongoose'

const conversationSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        title: {
            type: String,
            default: "New conversation",
            trim: true
        },

        messages: [
            {
                role: {
                    type: String,
                    enum: ["user", "assistant"],
                    required: true
                },

                content: {
                    type: String,
                    required: true,
                    trim: true
                },

                timestamp: {
                    type: Date,
                    default: Date.now
                }
            }
        ]
    },
    { timestamps: true }
)

const Conversation = mongoose.model("Conversation", conversationSchema)

export default Conversation