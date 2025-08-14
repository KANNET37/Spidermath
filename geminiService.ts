import { GoogleGenAI, Type } from "@google/genai";
import { Difficulty, Question, Operation } from '../types';

if (!process.env.API_KEY) {
    console.warn("API_KEY environment variable not set. Using a placeholder. This will fail if not replaced.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || " " });

const getPrompt = (difficulty: Difficulty, operation: Operation): string => {
    let problemType = '';
    let ageGroup = '';
    let constraints = '';

    switch (difficulty) {
        case Difficulty.Easy: ageGroup = 'for a 6-year-old'; break;
        case Difficulty.Medium: ageGroup = 'for a 9-year-old'; break;
        case Difficulty.Hard: ageGroup = 'for a 12-year-old'; break;
    }

    switch (operation) {
        case Operation.Addition:
            problemType = 'addition problem';
            switch (difficulty) {
                case Difficulty.Easy: constraints = 'Use two numbers, each under 20.'; break;
                case Difficulty.Medium: constraints = 'Involve adding two 2-digit numbers.'; break;
                case Difficulty.Hard: constraints = 'Involve a multi-step word problem adding three 2-digit numbers.'; break;
            }
            break;
        case Operation.Subtraction:
            problemType = 'subtraction problem';
            switch (difficulty) {
                case Difficulty.Easy: constraints = 'Subtract a single-digit number from a two-digit number under 20. The result must be positive.'; break;
                case Difficulty.Medium: constraints = 'Involve subtracting two 2-digit numbers, which may require borrowing.'; break;
                case Difficulty.Hard: constraints = 'Involve a multi-step word problem with subtraction.'; break;
            }
            break;
        case Operation.Multiplication:
            problemType = 'multiplication problem';
            switch (difficulty) {
                case Difficulty.Easy: constraints = 'Multiply two single-digit numbers (between 1 and 10).'; break;
                case Difficulty.Medium: constraints = 'Multiply a two-digit number by a single-digit number.'; break;
                case Difficulty.Hard: constraints = 'Create a word problem to multiply a two-digit number by a two-digit number.'; break;
            }
            break;
        case Operation.Division:
            problemType = 'division problem';
            constraints = 'The result must be a whole number (no remainder).';
            switch (difficulty) {
                case Difficulty.Easy: constraints += ' The dividend should be under 50 and the divisor a single-digit number.'; break;
                case Difficulty.Medium: constraints += ' Divide a two-digit or three-digit number by a single-digit number.'; break;
                case Difficulty.Hard: constraints += ' Create a word problem to divide a three-digit number by a two-digit number.'; break;
            }
            break;
    }

    return `Generate a ${problemType} ${ageGroup}. ${constraints} Provide only the question text and the single numeric answer.`;
};


const responseSchema = {
    type: Type.OBJECT,
    properties: {
        question: {
            type: Type.STRING,
            description: "The math question or word problem.",
        },
        answer: {
            type: Type.NUMBER,
            description: "The numerical answer to the question.",
        },
    },
    required: ["question", "answer"],
};


export const generateQuestion = async (difficulty: Difficulty, operation: Operation): Promise<Question> => {
    try {
        const prompt = getPrompt(difficulty, operation);
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.8,
            },
        });
        
        const jsonText = response.text.trim();
        const parsedJson = JSON.parse(jsonText);

        if (typeof parsedJson.question === 'string' && typeof parsedJson.answer === 'number') {
            return parsedJson as Question;
        } else {
            console.error("Parsed JSON does not match Question interface:", parsedJson);
            throw new Error("Invalid data structure received from API.");
        }
    } catch (error) {
        console.error("Error generating question:", error);
        // Fallback question in case of API error
        return {
            question: "Sorry, I couldn't create a question. How about this: What is 5 + 3?",
            answer: 8
        };
    }
};