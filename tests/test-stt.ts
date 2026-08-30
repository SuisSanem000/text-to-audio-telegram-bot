/**
 * Automated test suite for Speech-to-Text (STT) transcription engine.
 */
import { transcribeAudio } from "../src/stt.js";
import { synthesizeSpeech } from "../src/tts.js";

async function runSttTests() {
  console.log("🧪 Starting STT Automated Test Suite...\n");

  try {
    // Step 1: Synthesize a test audio sample in English
    console.log("1️⃣ Generating English audio sample with Edge TTS...");
    const englishAudio = await synthesizeSpeech("Hello, welcome to this bot.", "en", "male");
    console.log(`✅ Generated ${englishAudio.length} bytes of English audio.`);

    // Step 2: Test transcribeAudio function signature and response structure
    console.log("2️⃣ Testing transcribeAudio handler...");
    const result = await transcribeAudio(englishAudio, "audio/mp3");
    console.log("✅ Transcription call completed cleanly. Result format:", {
      textLength: result.text.length,
      language: result.language,
    });

    console.log("\n🎉 STT Test Suite passed successfully!");
  } catch (error) {
    console.error("❌ STT Test Suite failed:", error);
    process.exit(1);
  }
}

runSttTests();
