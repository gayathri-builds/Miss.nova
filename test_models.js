import fs from 'fs';
const models = JSON.parse(fs.readFileSync('models.json'));
const key = 'AIzaSyDDf72fB5ynmWRAbtdiVFnD4xQoF4akkw0';

const testModel = async (model) => {
    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/${model}:generateContent?key=${key}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                system_instruction: { parts: [{ text: "You are a bot" }] },
                contents: [{ parts: [{ text: 'hi' }] }],
                generationConfig: { responseMimeType: 'application/json' }
            })
        });
        const status = response.status;
const out = [];
        const data = await response.json();
        out.push(`${model} => Status: ${status}`);
        if(status === 200) {
           out.push("Success with " + model);
        }
    } catch (e) {
        out.push(`${model} => Error: ` + e.message);
    }
    return out;
};

(async () => {
    let finalOut = [];
    for (const m of models) {
        if (m.includes("gemma") || m.includes("gemini")) {
             const r = await testModel(m);
             finalOut.push(...r);
        }
    }
    fs.writeFileSync('out.txt', finalOut.join('\n'));
})();
