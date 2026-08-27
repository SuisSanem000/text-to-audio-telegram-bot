/**
 * Harness Engineering Tip 4: Thin coordinator (<55 lines).
 * Entry point for starting the Telegram Bot with Long Polling, native menu registration,
 * lightweight HTTP health-check server, and automated keep-alive ping for Render Free Tier 24/7 uptime.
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

  // Automated Keep-Alive: Prevents Render free tier from sleeping after 15 min
  const renderExternalUrl = process.env.RENDER_EXTERNAL_URL;
  if (renderExternalUrl) {
    const PING_INTERVAL = 10 * 60 * 1000; // Ping every 10 minutes (before 15 min idle threshold)
    setInterval(async () => {
      try {
        await fetch(renderExternalUrl);
        console.log(`⏱️ Keep-alive ping sent to ${renderExternalUrl}`);
      } catch (err) {
        console.warn("Keep-alive ping failed:", err);
      }
    }, PING_INTERVAL);
    console.log(`🔄 Auto keep-alive enabled for ${renderExternalUrl}`);
  }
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
