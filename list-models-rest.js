const https = require('https');

const apiKey = "AIzaSyCs6SdRMQC8pDtbxo7156-txi7Y9PU2rCA";
const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

https.get(url, (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
        try {
            const json = JSON.parse(data);
            if (json.models) {
                console.log("Available Models:");
                json.models.forEach(m => console.log(m.name));
            } else {
                console.log("No models found or error:", json);
            }
        } catch (e) {
            console.error(e);
            console.log("Raw data:", data);
        }
    });
}).on('error', (e) => {
    console.error(e);
});
