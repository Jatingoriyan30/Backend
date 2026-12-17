
import "dotenv/config";
import readline from "node:readline/promises";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage } from "@langchain/core/messages";

const model = new ChatGoogleGenerativeAI({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY
});

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const message = []

async function test() {
    try {
        const userInput = await rl.question("You: ",)

        message.push(new HumanMessage(userInput))

        const response = await model.invoke(message)

        message.push(response)

        console.log("AI: ", response.text)

    }

    catch (error) {

        console.log('AI error:', error.message);

    }

    test()
}

test()