/**
 * Harness Engineering Tip 1 & Tip 14: Text-to-Speech Engine Module.
 * Converts validated English text into spoken audio buffers using 100% free Google TTS API.
 */
import * as googleTTS from "google-tts-api";

/**
 * Synthesizes speech from English text and returns an audio Buffer.
 * Supports short and long text by handling multi-part splitting seamlessly.
 *
 * @param text English text to convert to audio
 * @returns Promise<Buffer> MP3 audio buffer ready to send via Telegram
 */
export async function synthesizeSpeech(text: string): Promise<Buffer> {
  const trimmed = text.trim();

  // If text is short (<= 200 chars), fetch a single base64 chunk
  if (trimmed.length <= 200) {
    const base64Audio = await googleTTS.getAudioBase64(trimmed, {
      lang: "en",
      slow: false,
      host: "https://translate.google.com",
      timeout: 10000,
    });
    return Buffer.from(base64Audio, "base64");
  }

  // If text is longer (> 200 chars), use getAllAudioBase64 to combine audio chunks
  const audioChunks = await googleTTS.getAllAudioBase64(trimmed, {
    lang: "en",
    slow: false,
    host: "https://translate.google.com",
    timeout: 15000,
    splitPunct: " ,.?!;\n",
  });

  const buffers = audioChunks.map((chunk) =>
    Buffer.from(chunk.base64, "base64")
  );

  return Buffer.concat(buffers);
}
