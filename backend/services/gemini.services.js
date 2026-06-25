const { GoogleGenAI, Type } = require('@google/genai');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Response Scheme
const recipeResponseSchema = {
    type: Type.OBJECT,
    properties: {
        chatid: { type: Type.INTEGER },
        filter: {
            type: Type.OBJECT,
            properties: {
                costLevel:       { type: Type.INTEGER, description: '1=very cheap 2=cheap 3=moderate 4=expensive 5=very expensive' },
                difficultyLevel: { type: Type.INTEGER, description: '1=easy 2=medium 3=hard' },
                calories:        { type: Type.INTEGER },
                servings:        { type: Type.INTEGER },
                prepTime:        { type: Type.INTEGER, description: 'minutes' },
                cookTime:        { type: Type.INTEGER, description: 'minutes' },
                comments:        { type: Type.STRING },
                cuisines: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: { name: { type: Type.STRING } },
                        required: ['name']
                    }
                },
                diets: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: { name: { type: Type.STRING } },
                        required: ['name']
                    }
                },
                ingredients: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name:    { type: Type.STRING },
                            include: { type: Type.BOOLEAN }
                        },
                        required: ['name', 'include']
                    }
                }
            },
            required: ['costLevel', 'difficultyLevel', 'calories', 'servings', 'prepTime', 'cookTime', 'comments', 'cuisines', 'diets', 'ingredients']
        },
        recipes: {
            type: Type.ARRAY,
            description: 'List of creative recipes matching the filtered criteria.',
            items: {
                type: Type.OBJECT,
                properties: {
                    name:            { type: Type.STRING },
                    image:           { type: Type.STRING, description: 'A working public URL to a representative food photo for this recipe (e.g. from Unsplash, Wikimedia Commons, or similar). Must start with https://.' },
                    description:     { type: Type.STRING },
                    instructions:    { type: Type.STRING, description: 'Detailed step-by-step cooking instructions.' },
                    costLevel:       { type: Type.INTEGER, description: '1=very cheap 2=cheap 3=moderate 4=expensive 5=very expensive' },
                    difficultyLevel: { type: Type.INTEGER, description: '1=easy 2=medium 3=hard' },
                    calories:        { type: Type.INTEGER },
                    servings:        { type: Type.INTEGER },
                    prepTime:        { type: Type.INTEGER, description: 'minutes' },
                    cookTime:        { type: Type.INTEGER, description: 'minutes' },
                    cuisines: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: { name: { type: Type.STRING } },
                            required: ['name']
                        }
                    },
                    diets: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: { name: { type: Type.STRING } },
                            required: ['name']
                        }
                    },
                    ingredients: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: { name: { type: Type.STRING } },
                            required: ['name']
                        }
                    }
                },
                required: ['name', 'image', 'description', 'instructions', 'costLevel', 'difficultyLevel', 'calories', 'servings', 'prepTime', 'cookTime', 'cuisines', 'diets', 'ingredients']
            }
        }
    },
    required: ['chatid', 'filter', 'recipes']
};

const MAX_RETRIES = 3;
const RETRY_DELAY_MS = 4000;

function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

// Prompt
function buildPrompt(chatid, filterData) {
    return `
        You are a professional chef. Analyze the following user parameters and generate custom recipes.
        - Chat ID: ${chatid}
        - Ingredients: ${JSON.stringify(filterData.ingredients)}
        - Cuisines: ${JSON.stringify(filterData.cuisines)}
        - Diets: ${JSON.stringify(filterData.diets)}
        - Prep time: ${filterData.prepTime} min, Cook time: ${filterData.cookTime} min
        - Difficulty: ${filterData.difficultyLevel}, Calories: ${filterData.calories}, Cost: ${filterData.costLevel}, Servings: ${filterData.servings}
        - Comments: "${filterData.comments || 'None'}"

        Instructions:
        1. Reflect corrected/standardized filter parameters in the "filter" output object.
        2. Map the provided Chat ID directly to the "chatid" field.
        3. Generate distinct, well-described recipes inside the "recipes" array.
        4. Correct any spelling mistakes in ingredient, cuisine or diet names.
        5. Return all numeric fields (costLevel, difficultyLevel, calories, servings, prepTime, cookTime) as integers.
        6. For each recipe provide a real, publicly accessible image URL (https) of the finished dish.
    `;
}

// Call and parse the response from Gemini
async function callGemini(prompt) {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: recipeResponseSchema,
            temperature: 0.7
        }
    });

    return JSON.parse(response.text);
}

function isRetryableError(error) {
    return error?.status === 503 || error?.status === 429;
}
// generate recipes
async function generateRecipesAI(chatid, filterData) {
    const prompt = buildPrompt(chatid, filterData);

    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
        try {
            return await callGemini(prompt);
        } catch (error) {
            const shouldRetry = isRetryableError(error) && attempt < MAX_RETRIES;

            if (!shouldRetry) {
                console.error('Gemini service error:', error);
                throw new Error('Could not obtain a structured response from Gemini.');
            }

            const delay = RETRY_DELAY_MS * attempt;
            console.warn(`Gemini unavailable (attempt ${attempt}/${MAX_RETRIES}), retrying in ${delay}ms...`);
            await sleep(delay);
        }
    }
}

module.exports = { generateRecipesAI };
