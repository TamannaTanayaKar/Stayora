
import Groq from "groq-sdk"

let groq

const getGroqClient = () => {
    if (!groq) {
        if (!process.env.GROQ_API_KEY) {
            throw new Error("GROQ_API_KEY is missing")
        }

        groq = new Groq({
            apiKey: process.env.GROQ_API_KEY
        })
    }

    return groq
}

export default getGroqClient
