import { ChatGoogle} from "@langchain/google/node";
import {HumanMessage, SystemMessage} from "langchain"

const chatModel = new ChatGoogle({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY
});

const titleModel = new ChatGoogle({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY
})

export async function generateResponse(message) {
     const response = await chatModel.invoke([
        new HumanMessage(message)
     ])

     return response.text
}

export async function generateChatTitle(message) {
    const response = await titleModel.invoke([
        new SystemMessage(`
            you are a helpful assistant that generates concise and descriptive titles for chat conversations.

            User will provide you with the first message of a chat conversation, and you will generate
            a title that capture the essence of the conversation in 2-4 words. The title should be
            clear, relevant, and engaging, giving users a quick understanding of the chat's topic. Avoid using generic terms like "Chat" or "Conversation" in the title.
            `),
            new HumanMessage(`
                Generate a title for the following chat message: "${message}"
                `)
    ])

    return response.text
}