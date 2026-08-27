/**
 * Harness Engineering Tip 1 & Tip 3: Decision documented in documentation/state.md
 * Configuration module to load and strictly validate environment variables.
 */
import dotenv from "dotenv";

dotenv.config();

export interface BotConfig {
  telegramBotToken: string;
  maxTextLength: number;
}

const telegramBotToken = process.env.TELEGRAM_BOT_TOKEN;

if (!telegramBotToken || telegramBotToken.trim() === "") {
  throw new Error(
    "Missing TELEGRAM_BOT_TOKEN in environment variables. Please check your .env file."
  );
}

export const config: BotConfig = {
  telegramBotToken: telegramBotToken.trim(),
  maxTextLength: 1000,
};
