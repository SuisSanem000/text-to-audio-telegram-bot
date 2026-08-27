/**
 * Harness Engineering Tip 1 & Tip 14: Bot Handlers and Routing Module.
 * Connects Telegram updates to validation and TTS pipelines using grammY,
 * supporting English/Persian languages and Male/Female voice switching.
 */
import { Bot, InlineKeyboard, InputFile } from "grammy";
import { config } from "./config.js";
import { validateTextInput } from "./validator.js";
import { synthesizeSpeech, VoiceGender } from "./tts.js";

export const bot = new Bot(config.telegramBotToken);

// User voice preference store (in-memory, defaults to "male")
const userVoicePreferences = new Map<number, VoiceGender>();

/**
 * Returns user's preferred voice gender (defaults to 'male').
 */
function getUserVoiceGender(userId: number): VoiceGender {
  return userVoicePreferences.get(userId) || "male";
}

/**
 * Generates the inline keyboard for voice selection.
 */
function createVoiceKeyboard(currentGender: VoiceGender): InlineKeyboard {
  return new InlineKeyboard()
    .text(
      currentGender === "male" ? "✅ 👨 Male (مرد)" : "👨 Male (مرد)",
      "voice_male"
    )
    .text(
      currentGender === "female" ? "✅ 👩 Female (زن)" : "👩 Female (زن)",
      "voice_female"
    );
}

// /start command: Welcome new users
bot.command("start", async (ctx) => {
  const currentVoice = getUserVoiceGender(ctx.from?.id || 0);

  const welcomeMessage =
    `👋 *Welcome to Text-to-Audio Bot!* / *به ربات تبدیل متن به صدا خوش آمدید!*\n\n` +
    `🇬🇧 Send any English text to get natural speech voice notes.\n` +
    `🇮🇷 هر متن فارسی ارسال کنید تا به صوت طبیعی تبدیل شود.\n\n` +
    `🎙️ *Current Voice / صدای فعلی:* ${currentVoice === "male" ? "👨 Male (مرد)" : "👩 Female (زن)"}\n\n` +
    `*Commands / دستورات:*\n` +
    `• /voice - Change Voice (Male 👨 / Female 👩)\n` +
    `• /help - Usage instructions & rules\n\n` +
    `_Try sending: "Hello there!" or "سلام! حال شما چطوره؟"_`;

  await ctx.reply(welcomeMessage, {
    parse_mode: "Markdown",
    reply_markup: createVoiceKeyboard(currentVoice),
  });
});

// /voice & /settings commands: Select Male / Female voice
bot.command(["voice", "settings"], async (ctx) => {
  const userId = ctx.from?.id || 0;
  const currentVoice = getUserVoiceGender(userId);

  await ctx.reply(
    `🎙️ *Select Voice Gender / انتخاب نوع صدا:*\n\n` +
    `Current: *${currentVoice === "male" ? "👨 Male (مرد)" : "👩 Female (زن)"}*`,
    {
      parse_mode: "Markdown",
      reply_markup: createVoiceKeyboard(currentVoice),
    }
  );
});

// Callback query handler for voice selection buttons
bot.callbackQuery(["voice_male", "voice_female"], async (ctx) => {
  const userId = ctx.from?.id || 0;
  const newGender: VoiceGender = ctx.callbackQuery.data === "voice_male" ? "male" : "female";

  userVoicePreferences.set(userId, newGender);

  await ctx.answerCallbackQuery({
    text: `Voice set to: ${newGender === "male" ? "👨 Male Voice" : "👩 Female Voice"}`,
  });

  await ctx.editMessageText(
    `✅ *Voice updated successfully! / نوع صدا تغییر یافت:*\n\n` +
    `Selected: *${newGender === "male" ? "👨 Male Voice (صدای مرد)" : "👩 Female Voice (صدای زن)"}*\n\n` +
    `Now send any English or Persian text to hear it!`,
    {
      parse_mode: "Markdown",
      reply_markup: createVoiceKeyboard(newGender),
    }
  );
});

// /help command: Usage guidance
bot.command("help", async (ctx) => {
  const helpMessage =
    `📖 *How to use this bot / راهنمای استفاده:*\n\n` +
    `1. Send any English (🇬🇧) or Persian (🇮🇷) text.\n` +
    `2. The bot will automatically detect the language and synthesize natural voice audio.\n` +
    `3. Use /voice to switch between Male 👨 and Female 👩 voice.\n\n` +
    `*Rules & Limitations:*\n` +
    `• Max length: ${config.maxTextLength} characters.\n` +
    `• Supported: English (English alphabet) & Persian (فارسی).\n\n` +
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
    // Ignore chat action failures if non-fatal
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
