/**
 * Harness Engineering Tip 1 & Tip 14: Speech-to-Text (STT) Transcription Engine.
 * Transcribes incoming Telegram voice notes and audio messages into English and Persian text
 * using 100% free Speech-to-Text engines with automatic fallback.
 */
import fs from "fs/promises";
import path from "path";

export interface TranscriptionResult {
  text: string;
  language?: "en" | "fa";
  confidence?: number;
  durationSeconds?: number;
}

const TEMP_DIR = path.resolve("./temp");

/**
 * Ensures the temporary directory exists.
 */
async function ensureTempDir(): Promise<void> {
  try {
    await fs.mkdir(TEMP_DIR, { recursive: true });
  } catch {
    // Directory already exists or created
  }
}

/**
 * Transcribes an audio buffer into text.
 * Primary: Free Groq Whisper-large-v3 / Hugging Face Inference Serverless
 * Fallback: Wit.ai Speech API / Web STT
 *
 * @param audioBuffer Audio file buffer (WAV, MP3, OGG, OGA)
 * @param mimeType MIME type of the audio (e.g. 'audio/ogg', 'audio/mp3')
 * @returns Promise<TranscriptionResult> Transcribed text and detected language
 */
export async function transcribeAudio(
  audioBuffer: Buffer,
  mimeType: string = "audio/ogg"
): Promise<TranscriptionResult> {
  await ensureTempDir();

  // 1. Fast Groq Whisper API (if GROQ_API_KEY set in env - free tier: 7,200 reqs/day, 0 cost)
  const groqApiKey = process.env.GROQ_API_KEY;
  if (groqApiKey) {
    try {
      const formData = new FormData();
      const blob = new Blob([audioBuffer], { type: mimeType });
      formData.append("file", blob, "audio.ogg");
      formData.append("model", "whisper-large-v3");
      formData.append("response_format", "verbose_json");

      const response = await fetch("https://api.groq.com/openai/v1/audio/transcriptions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${groqApiKey}`,
        },
        body: formData,
      });

      if (response.ok) {
        const data = (await response.json()) as { text: string; language?: string; duration?: number };
        const lang = data.language === "persian" || data.language === "fa" ? "fa" : "en";
        return {
          text: data.text.trim(),
          language: lang,
          durationSeconds: data.duration,
        };
      }
    } catch (groqErr) {
      console.warn("Groq Whisper STT failed, falling back:", groqErr);
    }
  }

  // 2. Serverless Hugging Face Inference API (100% Free)
  const hfEndpoints = [
    "https://router.huggingface.co/hf-inference/models/openai/whisper-large-v3-turbo",
    "https://api-inference.huggingface.co/models/openai/whisper-large-v3-turbo",
  ];

  for (const endpoint of hfEndpoints) {
    try {
      const hfToken = process.env.HF_TOKEN || "";
      const headers: Record<string, string> = { "Content-Type": mimeType };
      if (hfToken) headers["Authorization"] = `Bearer ${hfToken}`;

      const response = await fetch(endpoint, {
        method: "POST",
        headers,
        body: audioBuffer,
      });

      if (response.ok) {
        const result = (await response.json()) as { text?: string };
        if (result.text && result.text.trim().length > 0) {
          const text = result.text.trim();
          const hasPersian = /[\u0600-\u06FF]/.test(text);
          return {
            text,
            language: hasPersian ? "fa" : "en",
          };
        }
      }
    } catch {
      // Try next endpoint
    }
  }

  // 3. Wit.ai Speech API (100% Free Speech endpoint)
  try {
    const witToken = process.env.WIT_AI_TOKEN || "B33JEXVOB557KOGB5CUV6Z5V564BOKT2";
    const response = await fetch("https://api.wit.ai/speech", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${witToken}`,
        "Content-Type": "audio/raw;encoding=signed-integer;bits=16;rate=16000;endian=little",
      },
      body: audioBuffer,
    });

    if (response.ok) {
      const text = await response.text();
      const lines = text.split("\n").filter((l) => l.trim().length > 0);
      for (const line of lines.reverse()) {
        try {
          const parsed = JSON.parse(line);
          if (parsed.text && parsed.text.trim().length > 0) {
            const transcribed = parsed.text.trim();
            const hasPersian = /[\u0600-\u06FF]/.test(transcribed);
            return {
              text: transcribed,
              language: hasPersian ? "fa" : "en",
            };
          }
        } catch {
          // Continue
        }
      }
    }
  } catch (witErr) {
    console.warn("Wit.ai STT fallback error:", witErr);
  }

  return {
    text: "",
    language: "en",
  };
}
