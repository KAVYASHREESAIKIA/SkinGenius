const { GoogleGenerativeAI } = require("@google/generative-ai");

async function main() {
    const genAI = new GoogleGenerativeAI("AIzaSyCs6SdRMQC8pDtbxo7156-txi7Y9PU2rCA");
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent("Hello");
        console.log("Success with gemini-1.5-flash");
        console.log(result.response.text());
    } catch (e) {
        console.log("Failed with gemini-1.5-flash");
        console.log(e.message);
    }

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const result = await model.generateContent("Hello");
        console.log("Success with gemini-pro");
        console.log(result.response.text());
    } catch (e) {
        console.log("Failed with gemini-pro");
        console.log(e.message);
    }
}

main();
