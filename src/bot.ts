/**
 * Harness Engineering Tip 1 & Tip 14: Bot Handlers and Routing Module.
 * Connects Telegram updates to validation and TTS pipelines using grammY,
 * supporting English/Persian languages and Male/Female voice switching with
 * persistent bottom menus and inline selection cards.
 */
import { Bot, InlineKeyboard, Keyboard, InputFile } from "grammy";
import { config } from "./config.js";
import { validateTextInput } from "./validator.js";
import { synthesizeSpeech, VoiceGender } from "./tts.js";

export const bot = new Bot(config.telegramBotToken);

// User voice preference store (in-memory, defaults to "male")
const userVoicePreferences = new Map<number, VoiceGender>();

/**
 * Returns user's preferred voice gender (defaults to 'male').
 */
export function getUserVoiceGender(userId: number): VoiceGender {
  return userVoicePreferences.get(userId) || "male";
}

/**
 * Generates the inline keyboard for voice selection.
 */
export function createVoiceKeyboard(currentGender: VoiceGender): InlineKeyboard {
  return new InlineKeyboard()
    .text(
      currentGender === "male" ? "✅ 👨 Male Voice (صدای مرد)" : "👨 Male Voice (صدای مرد)",
      "voice_male"
    )
    .row()
    .text(
      currentGender === "female" ? "✅ 👩 Female Voice (صدای زن)" : "👩 Female Voice (صدای زن)",
      "voice_female"
    );
}

/**
 * Persistent bottom menu keyboard.
 */
export function createBottomMenuKeyboard(): Keyboard {
  return new Keyboard()
    .text("🎙️ Choose Voice (انتخاب صدا)")
    .text("❓ Help (راهنما)")
    .resized()
    .persistent();
}

// /start command: Welcome new users and present voice menu
bot.command("start", async (ctx) => {
  const userId = ctx.from?.id || 0;
  const currentVoice = getUserVoiceGender(userId);

  const welcomeMessage =
    `👋 *Welcome to Text-to-Audio Bot!* / *به ربات تبدیل متن به صدا خوش آمدید!*\n\n` +
    `🇬🇧 Send any English text to get spoken voice notes.\n` +
    `🇮🇷 هر متن فارسی ارسال کنید تا به صوت طبیعی تبدیل شود.\n\n` +
    `⚙️ *Current Voice / صدای انتخابی شما:*\n` +
    `👉 *${currentVoice === "male" ? "👨 Male Voice (صدای مرد)" : "👩 Female Voice (صدای زن)"}*\n\n` +
    `_Tap a button below to switch voice, or simply send text to convert:_`;

  await ctx.reply(welcomeMessage, {
    parse_mode: "Markdown",
    reply_markup: createVoiceKeyboard(currentVoice),
  });

  // Also send/refresh the persistent bottom keyboard
  await ctx.reply("💡 Use the bottom menu buttons anytime for quick access:", {
    reply_markup: createBottomMenuKeyboard(),
  });
});

// /voice, /menu & /settings commands: Select Male / Female voice
bot.command(["voice", "menu", "settings"], async (ctx) => {
  const userId = ctx.from?.id || 0;
  const currentVoice = getUserVoiceGender(userId);

  await ctx.reply(
    `🎙️ *Voice Settings / تنظیمات صدا*\n\n` +
    `Choose your preferred voice gender for speech synthesis:\n` +
    `صدای مورد نظر خود را برای خواندن متن‌ها انتخاب کنید:\n\n` +
    `Current Setting: *${currentVoice === "male" ? "👨 Male Voice (صدای مرد)" : "👩 Female Voice (صدای زن)"}*`,
    {
      parse_mode: "Markdown",
      reply_markup: createVoiceKeyboard(currentVoice),
    }
  );
});

// Handle bottom menu text clicks: "🎙️ Choose Voice (انتخاب صدا)"
bot.hears(["🎙️ Choose Voice (انتخاب صدا)", "Choose Voice", "تغییر صدا", "انتخاب صدا"], async (ctx) => {
  const userId = ctx.from?.id || 0;
  const currentVoice = getUserVoiceGender(userId);

  await ctx.reply(
    `🎙️ *Voice Settings / تنظیمات صدا*\n\n` +
    `Current Setting: *${currentVoice === "male" ? "👨 Male Voice (صدای مرد)" : "👩 Female Voice (صدای زن)"}*\n\n` +
    `Select your desired voice below:`,
    {
      parse_mode: "Markdown",
      reply_markup: createVoiceKeyboard(currentVoice),
    }
  );
});

// Handle bottom menu text clicks: "❓ Help (راهنما)"
bot.hears(["❓ Help (راهنما)", "Help", "راهنما"], async (ctx) => {
  const helpMessage =
    `📖 *How to use this bot / راهنمای استفاده:*\n\n` +
    `1. Send any English (🇬🇧) or Persian (🇮🇷) text.\n` +
    `2. The bot will automatically detect the language and synthesize natural voice audio.\n` +
    `3. Use the menu buttons or /voice to switch between Male 👨 and Female 👩 voice.\n\n` +
    `*Rules & Limitations:*\n` +
    `• Max length: ${config.maxTextLength} characters per message.\n` +
    `• Supported: English & Persian (فارسی).\n\n` +
    `🎙️ Enjoy high-quality voice messages!`;

  await ctx.reply(helpMessage, { parse_mode: "Markdown" });
});

// Callback query handler for voice selection buttons
bot.callbackQuery(["voice_male", "voice_female"], async (ctx) => {
  const userId = ctx.from?.id || 0;
  const newGender: VoiceGender = ctx.callbackQuery.data === "voice_male" ? "male" : "female";

  userVoicePreferences.set(userId, newGender);

  await ctx.answerCallbackQuery({
    text: `Voice updated to: ${newGender === "male" ? "👨 Male Voice" : "👩 Female Voice"}`,
  });

  await ctx.editMessageText(
    `✅ *Voice updated successfully! / نوع صدا تغییر یافت:*\n\n` +
    `Selected Voice: *${newGender === "male" ? "👨 Male Voice (صدای مرد)" : "👩 Female Voice (صدای زن)"}*\n\n` +
    `🎙️ Send any English or Persian text to hear it spoken!`,
    {
      parse_mode: "Markdown",
      reply_markup: createVoiceKeyboard(newGender),
    }
  );
});

// /help command
bot.command("help", async (ctx) => {
  const helpMessage =
    `📖 *How to use this bot / راهنمای استفاده:*\n\n` +
    `1. Send any English (🇬🇧) or Persian (🇮🇷) text.\n` +
    `2. The bot will automatically detect the language and synthesize natural voice audio.\n` +
    `3. Use the menu or /voice to switch between Male 👨 and Female 👩 voice.\n\n` +
    `*Rules & Limitations:*\n` +
    `• Max length: ${config.maxTextLength} characters.\n` +
    `• Supported: English & Persian (فارسی).\n\n` +
    `🎙️ Enjoy high-quality voice messages!`;

  await ctx.reply(helpMessage, { parse_mode: "Markdown" });
});

// Text message handler: Core TTS pipeline
bot.on("message:text", async (ctx) => {
  const userText = ctx.message.text;

  // Validate the input and detect language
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
    // Non-fatal if chat action fails
  }

  const userId = ctx.from?.id || 0;
  const preferredGender = getUserVoiceGender(userId);
  const detectedLanguage = validation.language || "en";

  try {
    // Synthesize natural speech
    const audioBuffer = await synthesizeSpeech(userText, detectedLanguage, preferredGender);

    // Send back as a voice message
    await ctx.replyWithVoice(new InputFile(audioBuffer, "voice.mp3"), {
      reply_parameters: { message_id: ctx.message.message_id },
    });
  } catch (error) {
    console.error("TTS Synthesis Error:", error);
    await ctx.reply(
      "⚠️ Sorry, an error occurred while generating your audio. Please try again with shorter text.\n" +
      "⚠️ متاسفانه در تولید صوت خطایی رخ داد. لطفاً مجدداً امتحان کنید.",
      {
        reply_parameters: { message_id: ctx.message.message_id },
      }
    );
  }
});

// Global error handler
bot.catch((err) => {
  console.error("Unhandled error in bot handler:", err);
});
