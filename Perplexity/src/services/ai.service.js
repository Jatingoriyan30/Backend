import { ChatGoogle } from "@langchain/google/node";

const model = new ChatGoogle({
    model: "gemini-4-hydrogen",
    apiKey: process.env.GEMINI_API_KEY
});

export async function testAi() {
    model.invoke("What is AI explain under 100 words?").then((response) => {
        console.log(response.text)
    })
}