import type { Question } from "@/types/shared";

export const QUIZ_STORAGE_KEY = "quizQuestions";

/**
 * Parses a raw text string into a question and an answer object.
 * @param {string} rawText - The input string, e.g., "The capital of France is PARIS."
 * @returns {{question: string, answer: string}}
 */
export function parseQuestionAndAnswer(rawText: string): {
  question: string;
  answer: string;
} {
  const words = rawText.split(" ");
  let answerStartIndex = -1;

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const cleanWord = word.replace(/[.,!?]$/, "");

    if (cleanWord.length > 1 && cleanWord === cleanWord.toUpperCase()) {
      answerStartIndex = i;
      break;
    }
  }

  if (answerStartIndex === -1) {
    return {
      question: rawText.trim(),
      answer: "", // No answer found
    };
  }

  const questionPart = words.slice(0, answerStartIndex).join(" ");
  const answerPart = words.slice(answerStartIndex).join(" ");

  return {
    question: questionPart.trim() + " ",
    answer: answerPart.trim().replace(/[.,!?]$/, ""),
  };
}

/**
 * Retrieves all current quiz questions from localStorage.
 * @returns {Question[]} An array of question objects, or an empty array.
 */
export function getSavedQuestions(): Question[] {
  const savedQuestions = localStorage.getItem(QUIZ_STORAGE_KEY);
  return savedQuestions ? JSON.parse(savedQuestions) : [];
}
