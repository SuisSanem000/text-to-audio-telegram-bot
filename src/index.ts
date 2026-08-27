/**
 * Harness Engineering Tip 4: Thin coordinator (<30 lines).
 * Entry point for starting the Telegram Bot with Long Polling.
 */
import { bot } from "./bot.js";
import { config } from "./config.js";

console.log("🚀 Starting Text-to-Audio Telegram Bot...");

// Handle graceful shutdown
const stopBot = async (signal: string) => {
  console.log(`\n🛑 Received ${signal}. Stopping bot gracefully...`);
  await bot.stop();
  process.exit(0);
};

process.once("SIGINT", () => stopBot("SIGINT"));
process.once("SIGTERM", () => stopBot("SIGTERM"));

// Start Long Polling against Telegram API servers
bot.start({
  onStart: (botInfo) => {
    console.log(`✅ Bot @${botInfo.username} is running and listening for messages!`);
    console.log(`Max text length configured: ${config.maxTextLength} characters.`);
  },
});
