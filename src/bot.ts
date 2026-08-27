/**
 * Harness Engineering Tip 1 & Tip 14: Bot Handlers and Routing Module.
 * Connects Telegram updates to validation and TTS pipelines using grammY.
 */
import { Bot, InputFile } from "grammy";
import { config } from "./config.js";
import { validateTextInput } from "./validator.js";
import { synthesizeSpeech } from "./tts.js";

export const bot = new Bot(config.telegramBotToken);

// /start command: Welcome new users
bot.command("start", async (ctx) => {
  const welcomeMessage =
    `👋 *Welcome to Text-to-Audio Bot!*\n\n` +
    `Send me any English text message, and I'll convert it into a voice audio message for you.\n\n` +
    `*Commands:*\n` +
    `• /start - Show this welcome message\n` +
    `• /help - Usage instructions & rules\n\n` +
    `_Try sending: "Hello! Have a wonderful day."_`;

  await ctx.reply(welcomeMessage, { parse_mode: "Markdown" });
});

// /help command: Usage guidance
bot.command("help", async (ctx) => {
  const helpMessage =
    `📖 *How to use this bot:*\n\n` +
    `1. Simply type or paste an English text message and send it to this chat.\n` +
    `2. The bot will synthesize speech and reply with a playable voice note.\n\n` +
    `*Rules & Limitations:*\n` +
    `• Only English text is supported.\n` +
    `• Maximum length is ${config.maxTextLength} characters per message.\n` +
    `• Emoji-only or empty messages will be rejected.\n\n` +
    `Enjoy converting your text to audio! 🎙️`;

  await ctx.reply(helpMessage, { parse_mode: "Markdown" });
});

// Text message handler: Core TTS pipeline
bot.on("message:text", async (ctx) => {
  const userText = ctx.message.text;

  // Validate the input
  const validation = validateTextInput(userText);
  if (!validation.isValid) {
    await ctx.reply(validation.error || "⚠️ Invalid input.", {
      reply_parameters: { message_id: ctx.message.message_id },
    });
    return;
  }

  // Show "recording voice..." status in Telegram UI
  try {
    await ctx.replyWithChatAction("record_voice");
  } catch (err) {
    // Ignore chat action failures if non-fatal
  }

  try {
    // Synthesize English speech
    const audioBuffer = await synthesizeSpeech(userText);

    // Send back as a voice message
    await ctx.replyWithVoice(new InputFile(audioBuffer, "voice.mp3"), {
      reply_parameters: { message_id: ctx.message.message_id },
    });
  } catch (error) {
    console.error("TTS Synthesis Error:", error);
    await ctx.reply(
      "⚠️ Sorry, an error occurred while generating your audio. Please try again with shorter text.",
      {
        reply_parameters: { message_id: ctx.message.message_id },
      }
    );
  }
});

// Global error handler (Harness Tip 24: Error observability)
bot.catch((err) => {
  console.error("Unhandled error in bot handler:", err);
});
