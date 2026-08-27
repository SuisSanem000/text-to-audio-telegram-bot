/**
 * Harness Engineering Tip 4: Thin coordinator (<45 lines).
 * Entry point for starting the Telegram Bot with Long Polling, native menu registration,
 * and a lightweight HTTP health-check server for Render Free Tier web hosting.
 */
import http from "http";
import { bot } from "./bot.js";
import { config } from "./config.js";

console.log("🚀 Starting Text-to-Audio Telegram Bot...");

// Lightweight HTTP health-check server for Render 24/7 Free Web Service
const port = process.env.PORT || 3000;
const server = http.createServer((_req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("🤖 Telegram Text-to-Audio Bot is online and running 24/7!\n");
});

server.listen(port, () => {
  console.log(`🌐 Health-check server listening on port ${port}`);
});

// Handle graceful shutdown
const stopBot = async (signal: string) => {
  console.log(`\n🛑 Received ${signal}. Stopping bot gracefully...`);
  server.close();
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
