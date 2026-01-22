const { GoogleGenerativeAI } = require("@google/generative-ai");

// Define a minimal custom fetch to intercept the request if needed, 
// but for now let's just use the strict ListModels call if the SDK supports it cleanly?
// Actually the SDK doesn't expose listModels directly on the main class easily in all versions.
// Let's try to infer from a direct REST call if the SDK fails us, 
// but first let's try 'gemini-1.0-pro' since 'gemini-pro' is an alias that might be dead for some.

async function main() {
    const genAI = new GoogleGenerativeAI("AIzaSyCs6SdRMQC8pDtbxo7156-txi7Y9PU2rCA");

    const modelsToTry = ["gemini-1.0-pro", "gemini-1.5-pro", "gemini-1.5-flash-latest"];

    for (const modelName of modelsToTry) {
        try {
            console.log(`Testing ${modelName}...`);
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent("Hi");
            console.log(`SUCCESS: ${modelName} works!`);
            return; // Exit on first success
        } catch (e) {
            console.log(`FAILED: ${modelName}`);
        }
    }
}

main();
