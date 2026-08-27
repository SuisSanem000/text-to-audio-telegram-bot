/**
 * Harness Engineering Tip 1 & Tip 14: Input validation module.
 * Source of truth for validating user text input (English & Persian) prior to TTS synthesis.
 */
import { config } from "./config.js";

export type SupportedLanguage = "en" | "fa";

export interface ValidationResult {
  isValid: boolean;
  language?: SupportedLanguage;
  error?: string;
}

// Unicode regex for Persian/Arabic letters (including Persian specific: گ چ پ ژ)
const PERSIAN_REGEX = /[\u0600-\u06FF\uFB8A\u067E\u0686\u06AF\u06CC]/;
const ENGLISH_REGEX = /[a-zA-Z]/;

/**
 * Validates incoming text to ensure it's suitable for English or Persian TTS.
 * @param text The input message string from Telegram
 * @returns ValidationResult with isValid status, detected language, and error message if invalid
 */
export function validateTextInput(text: string | undefined): ValidationResult {
  if (!text || text.trim().length === 0) {
    return {
      isValid: false,
      error: "⚠️ Please send a non-empty text message.\n⚠️ لطفاً یک پیام متنی غیر خالی ارسال کنید.",
    };
  }

  const trimmed = text.trim();

  // Length check (max characters allowed)
  if (trimmed.length > config.maxTextLength) {
    return {
      isValid: false,
      error: `⚠️ Message too long. Maximum allowed length is ${config.maxTextLength} characters (your message is ${trimmed.length} characters).\n` +
             `⚠️ پیام شما بیش از حد طولانی است. حداکثر طول مجاز ${config.maxTextLength} کاراکتر است.`,
    };
  }

  const hasPersian = PERSIAN_REGEX.test(trimmed);
  const hasEnglish = ENGLISH_REGEX.test(trimmed);

  // Check if text has neither English nor Persian (e.g. only emojis, symbols, numbers)
  if (!hasPersian && !hasEnglish) {
    return {
      isValid: false,
      error: "⚠️ Only English and Persian (فارسی) text is supported.\n" +
             "⚠️ فقط متون انگلیسی و فارسی پشتیبانی می‌شوند.",
    };
  }

  // If both or Persian detected, prioritize Persian if Persian characters dominate or exist
  const language: SupportedLanguage = hasPersian ? "fa" : "en";

  return {
    isValid: true,
    language,
  };
}
