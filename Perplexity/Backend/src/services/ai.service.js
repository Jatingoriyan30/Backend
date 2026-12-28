import { ChatGoogle } from "@langchain/google/node";
import { ChatGroq } from "@langchain/groq"
import { HumanMessage, SystemMessage, AIMessage } from "langchain"

const chatModel = new ChatGoogle({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY
});

const titleModel = new ChatGroq({
    model: "openai/gpt-oss-20b",
    apiKey: process.env.GROQ_API_KEY,
    temperature: 0
})

export async function generateResponse(messages) {
    const response = await chatModel.invoke(messages.map(msg => {
        if (msg.role == "user") {
            return new HumanMessage(msg.content)
        } else if (msg.role == "ai") {
            return new AIMessage(msg.content)
        }
    }))

    return response.content
}

export async function generateChatTitle(message) {
    const response = await titleModel.invoke([
        new SystemMessage(`
            you are a helpful assistant that generates concise and descriptive titles for chat conversations.

            User will provide you with the first message of a chat conversation, and you will generate
            a title that capture the essence of the conversation in 2-4 words. The title should be
            clear, relevant, and engaging, giving users a quick understanding of the chat's topic. Avoid using generic terms like "Chat" or "Conversation".
             Return only the title.
            `),
        new HumanMessage(`
                Generate a title for the following chat message: "${message}"
                `)
    ])

    return response.content
}