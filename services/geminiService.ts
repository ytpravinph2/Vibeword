
import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini SDK using process.env.API_KEY directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCodeAdvice = async (code: string, mode: 'explain' | 'refactor' | 'debug') => {
  const prompt = {
    explain: "Explain this code concisely for a developer:",
    refactor: "Refactor this code to be more performant and cleaner. Return only the code in a markdown block:",
    debug: "Identify potential bugs or issues in this code and suggest fixes:"
  }[mode];

  try {
    // For coding-related tasks, 'gemini-3-pro-preview' is the recommended model.
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `${prompt}\n\n\`\`\`\n${code}\n\`\`\``
    });
    // Use the .text property to access the response.
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error connecting to the vibe intelligence. Check your connection.";
  }
};

export const getAutocomplete = async (codeBefore: string, codeAfter: string) => {
  try {
    // Providing context of what's before and after the cursor for better completion
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `You are an expert pair programmer. Complete the code between the [CURSOR] marker. 
      Return ONLY the code to be inserted at the cursor. Do not include markdown blocks, just the raw text.
      
      CODE BEFORE:
      ${codeBefore}
      [CURSOR]
      CODE AFTER:
      ${codeAfter}`,
      config: {
        maxOutputTokens: 100,
        temperature: 0.2, // Low temperature for deterministic code completion
      }
    });
    return response.text?.replace(/```[a-z]*\n?|```/g, '').trim();
  } catch (error) {
    console.error("Autocomplete Error:", error);
    return null;
  }
};
