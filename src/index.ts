/**
 * Harness Engineering Tip 4: Thin coordinator (<65 lines).
 * Dual-Mode Entry Point:
 * - Webhook Mode (Cloud / Render): Wakes up automatically on incoming Telegram messages via HTTPS webhook.
 * - Long Polling Mode (Local Dev): Starts standard getUpdates loop when running locally.
 */
import http from "http";
import { webhookCallback } from "grammy";
import { bot } from "./bot.js";
import { config } from "./config.js";

console.log("🚀 Starting Text-to-Audio Telegram Bot...");

const port = Number(process.env.PORT) || 3000;
const renderExternalUrl = process.env.RENDER_EXTERNAL_URL;

// Register native Telegram bot menu commands on startup
bot.api.setMyCommands([
  { command: "start", description: "🚀 Start & Welcome / شروع" },
  { command: "voice", description: "🎙️ Choose Voice (Male / Female) / انتخاب صدا" },
  { command: "menu", description: "⚙️ Main Menu / منوی اصلی" },
  { command: "help", description: "❓ Help & Usage / راهنما" },
]).catch((err) => {
  console.warn("Could not set bot commands menu:", err);
});

// Create HTTP server for Webhooks & Health Checks
const handleWebhook = webhookCallback(bot, "http");

const server = http.createServer(async (req, res) => {
  // Webhook endpoint for Telegram
  if (req.method === "POST" && (req.url === "/webhook" || req.url === "/")) {
    try {
      return await handleWebhook(req, res);
    } catch (err) {
      console.error("Webhook processing error:", err);
      res.writeHead(500);
      return res.end("Webhook error");
    }
  }

  // Health check endpoint for Render
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("🤖 Telegram Text-to-Audio Bot is online and running 24/7!\n");
});

// Bind to 0.0.0.0 for Render cloud compatibility
server.listen(port, "0.0.0.0", async () => {
  console.log(`🌐 Server listening on 0.0.0.0:${port}`);

  if (renderExternalUrl) {
    // CLOUD MODE: Webhook
    const webhookUrl = `${renderExternalUrl.replace(/\/$/, "")}/webhook`;
    console.log(`☁️ Cloud environment detected. Registering Telegram Webhook: ${webhookUrl}`);
    try {
      await bot.api.setWebhook(webhookUrl);
      console.log(`✅ Telegram Webhook registered successfully!`);
    } catch (err) {
      console.error("Failed to register webhook:", err);
    }
  } else {
    // LOCAL MODE: Long Polling
    console.log("💻 Local environment detected. Starting Long Polling...");
    try {
      await bot.api.deleteWebhook();
    } catch {
      // Ignore if no webhook exists
    }
    bot.start({
      onStart: (botInfo) => {
        console.log(`✅ Bot @${botInfo.username} is running and listening via Long Polling!`);
      },
    });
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
