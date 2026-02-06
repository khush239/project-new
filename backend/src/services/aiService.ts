import dotenv from 'dotenv';
import { ExpenseInput } from '../database/db';

dotenv.config();

const API_KEY = process.env.AI_API_KEY;

// Google Gemini API Configuration
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

interface ParsedExpense {
    amount: number;
    currency: string;
    category: string;
    description: string;
    merchant: string | null;
}

export async function parseExpense(input: string): Promise<ExpenseInput & { parsed: boolean }> {
    if (!API_KEY) {
        throw new Error('AI_API_KEY is not set');
    }

    const systemPrompt = `
    You are an expense parser. Extract expense information from natural language input.

    RULES:
    1. Extract the amount as a number (no currency symbols)
    2. Default currency is INR unless explicitly mentioned (USD, EUR, etc.)
    3. Categorize into EXACTLY one of these categories:
       - Food & Dining (restaurants, cafes, food delivery, groceries)
       - Transport (uber, ola, taxi, fuel, parking, metro)
       - Shopping (clothes, electronics, amazon, flipkart)
       - Entertainment (movies, netflix, spotify, games)
       - Bills & Utilities (electricity, water, internet, phone)
       - Health (medicine, doctor, gym, pharmacy)
       - Travel (flights, hotels, trips)
       - Other (anything that doesn't fit above)
    4. Description should be a clean summary (not the raw input)
    5. Merchant is the company/store name if mentioned, null otherwise
    
    RESPOND ONLY WITH VALID JSON, no other text (no markdown code blocks):
    {
      "amount": <number>,
      "currency": "<string>",
      "category": "<string>",
      "description": "<string>",
      "merchant": "<string or null>"
    }
  `;

    try {
        const response = await fetch(`${GEMINI_API_URL}?key=${API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: `${systemPrompt}\n\nUser Input: "${input}"`
                    }]
                }],
                generationConfig: {
                    temperature: 0.1,
                    responseMimeType: "application/json"
                }
            })
        });

        if (!response.ok) {
            const text = await response.text();
            throw new Error(`AI API Error: ${response.status} ${text}`);
        }

        const data = await response.json();
        let content = data.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!content) {
            throw new Error('No content received from AI');
        }

        // Clean up markdown code blocks if Gemini returns them despite instructions
        content = content.replace(/```json/g, '').replace(/```/g, '').trim();

        const parsed = JSON.parse(content);

        if (parsed.error) {
            throw new Error(parsed.error);
        }

        return {
            amount: parsed.amount,
            currency: parsed.currency || 'INR',
            category: parsed.category || 'Other',
            description: parsed.description,
            merchant: parsed.merchant || null,
            original_input: input,
            parsed: true
        };

    } catch (error) {
        console.error('Error parsing expense:', error);
        throw error;
    }
}
