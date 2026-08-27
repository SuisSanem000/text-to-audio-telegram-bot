/**
 * Harness Engineering Tip 1 & Tip 14: Input validation module.
 * Source of truth for validating user text input prior to TTS synthesis.
 */
import { config } from "./config.js";

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * Validates incoming text to ensure it's suitable for English TTS.
 * @param text The input message string from Telegram
 * @returns ValidationResult with isValid status and an optional user-friendly error message
 */
export function validateTextInput(text: string | undefined): ValidationResult {
  if (!text || text.trim().length === 0) {
    return {
      isValid: false,
      error: "⚠️ Please send a non-empty text message.",
    };
  }

  const trimmed = text.trim();

  // Length check (max characters allowed)
  if (trimmed.length > config.maxTextLength) {
    return {
      isValid: false,
      error: `⚠️ Message too long. Maximum allowed length is ${config.maxTextLength} characters (your message is ${trimmed.length} characters).`,
    };
  }

  // English / Latin character check
  // Must contain at least one English alphabetic character [a-zA-Z]
  const hasEnglishCharacters = /[a-zA-Z]/.test(trimmed);

  if (!hasEnglishCharacters) {
    return {
      isValid: false,
      error: "⚠️ Only English text is supported. Please send a message containing English words or letters.",
    };
  }

  return {
    isValid: true,
  };
}
