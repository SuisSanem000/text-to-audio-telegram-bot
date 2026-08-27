/**
 * Harness Engineering Tip 4: Thin coordinator (<35 lines).
 * Entry point for starting the Telegram Bot with Long Polling and native menu registration.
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

// Register native Telegram bot menu commands on startup
bot.api.setMyCommands([
  { command: "start", description: "🚀 Start & Welcome / شروع" },
  { command: "voice", description: "🎙️ Choose Voice (Male / Female) / انتخاب صدا" },
  { command: "menu", description: "⚙️ Main Menu / منوی اصلی" },
  { command: "help", description: "❓ Help & Usage / راهنما" },
]).catch((err) => {
  console.warn("Could not set bot commands menu:", err);
});

// Start Long Polling against Telegram API servers
bot.start({
  onStart: (botInfo) => {
    console.log(`✅ Bot @${botInfo.username} is running and listening for messages!`);
    console.log(`Max text length configured: ${config.maxTextLength} characters.`);
  },
});
