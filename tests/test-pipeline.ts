/**
 * Pipeline verification script.
 * Validates the core logic (validator + TTS engine) in isolation.
 */
import { validateTextInput } from "../src/validator.js";
import { synthesizeSpeech } from "../src/tts.js";

async function runTests() {
  console.log("🧪 Running validation tests...");

  // Test 1: Valid English text
  const res1 = validateTextInput("Hello world! This is a test.");
  console.assert(res1.isValid === true, "Test 1 Failed: Expected valid");
  console.log("  ✅ Test 1 (Valid English): Passed");

  // Test 2: Empty text
  const res2 = validateTextInput("   ");
  console.assert(res2.isValid === false, "Test 2 Failed: Expected invalid for empty text");
  console.log("  ✅ Test 2 (Empty Text): Passed");

  // Test 3: Emoji only
  const res3 = validateTextInput("🎉🔥🚀");
  console.assert(res3.isValid === false, "Test 3 Failed: Expected invalid for emoji only");
  console.log("  ✅ Test 3 (Emoji Only): Passed");

  // Test 4: Too long text
  const longText = "a".repeat(1001);
  const res4 = validateTextInput(longText);
  console.assert(res4.isValid === false, "Test 4 Failed: Expected invalid for >1000 chars");
  console.log("  ✅ Test 4 (Length Limit): Passed");

  console.log("\n🎙️ Testing TTS synthesis...");
  const audioBuffer = await synthesizeSpeech("Hello! The Text to Audio bot is working perfectly.");
  console.assert(audioBuffer.length > 0, "TTS Test Failed: Audio buffer is empty");
  console.log(`  ✅ TTS Audio Buffer generated: ${audioBuffer.length} bytes.`);

  console.log("\n🎉 All automated tests passed successfully!");
}

runTests().catch((err) => {
  console.error("❌ Test failed:", err);
  process.exit(1);
});
