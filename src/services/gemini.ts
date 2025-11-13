import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

/**
 * Generates 3 incorrect choices (distractors) for a given question and answer.
 * @param {string} question - e.g. "The Father of Ilocano Literature is "
 * @param {string} answer - e.g. "PEDRO BUKANEG"
 * @returns {Promise<string[]>} An array of 3 incorrect choices.
 */
export async function generateChoices(
  question: string,
  answer: string
): Promise<string[]> {
  try {
    console.log("🔍 Generating choices for:", { question, answer });

    const prompt = `You are a quiz generation assistant.
Given a question and its correct answer, generate exactly 3 unique and plausible *incorrect* multiple-choice options (distractors).
Do not include the correct answer in your list.

Question: "${question}"
Correct Answer: "${answer}"

Respond ONLY with a JSON array of strings. Example:
["Wrong answer 1", "Wrong answer 2", "Wrong answer 3"]`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const text = response.text ?? "";

    console.log("🧠 Gemini raw output:", text);

    if (!text) {
      console.warn("⚠️ Gemini returned an empty response.");
      return [];
    }

    // Clean markdown and extract JSON array
    const cleanText = text.replace(/```json|```/g, "").trim();
    const match = cleanText.match(/\[.*?\]/s); // 's' flag for multiline

    if (!match) {
      console.warn("⚠️ No valid JSON array found in:", cleanText);
      return [];
    }

    const parsed = JSON.parse(match[0]);

    if (Array.isArray(parsed) && parsed.length >= 3) {
      console.log("✅ Generated choices:", parsed.slice(0, 3));
      return parsed.slice(0, 3);
    } else {
      console.warn("⚠️ Invalid array format or insufficient choices:", parsed);
      return [];
    }
  } catch (error) {
    console.error("🔥 Error generating choices:", error);
    if (error instanceof Error) {
      console.error("Error message:", error.message);
      console.error("Error stack:", error.stack);
    }
    return [];
  }
}
