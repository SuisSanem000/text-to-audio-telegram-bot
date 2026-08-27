import { EdgeTTS } from "node-edge-tts";
import fs from "fs/promises";
import path from "path";

async function testEdgeTTS() {
  const tempDir = path.resolve("./temp");
  await fs.mkdir(tempDir, { recursive: true });

  console.log("Testing Edge TTS with English Male voice...");
  const ttsMaleEn = new EdgeTTS({ voice: "en-US-GuyNeural" });
  const fileEn = path.join(tempDir, "test-male-en.mp3");
  await ttsMaleEn.ttsPromise("Hello! This is a natural male English voice.", fileEn);
  const bufEn = await fs.readFile(fileEn);
  console.log("✅ English Male audio file generated:", bufEn.length, "bytes");

  console.log("Testing Edge TTS with Persian Male voice...");
  const ttsMaleFa = new EdgeTTS({ voice: "fa-IR-FaridNeural" });
  const fileFaMale = path.join(tempDir, "test-male-fa.mp3");
  await ttsMaleFa.ttsPromise("سلام! این صدای طبیعی مردانه به زبان فارسی است.", fileFaMale);
  const bufFaMale = await fs.readFile(fileFaMale);
  console.log("✅ Persian Male audio file generated:", bufFaMale.length, "bytes");

  console.log("Testing Edge TTS with Persian Female voice...");
  const ttsFemaleFa = new EdgeTTS({ voice: "fa-IR-DilaraNeural" });
  const fileFaFemale = path.join(tempDir, "test-female-fa.mp3");
  await ttsFemaleFa.ttsPromise("سلام! این صدای طبیعی زنانه به زبان فارسی است.", fileFaFemale);
  const bufFaFemale = await fs.readFile(fileFaFemale);
  console.log("✅ Persian Female audio file generated:", bufFaFemale.length, "bytes");

  console.log("Testing Edge TTS with English Female voice...");
  const ttsFemaleEn = new EdgeTTS({ voice: "en-US-JennyNeural" });
  const fileEnFemale = path.join(tempDir, "test-female-en.mp3");
  await ttsFemaleEn.ttsPromise("Hello! This is a natural female English voice.", fileEnFemale);
  const bufEnFemale = await fs.readFile(fileEnFemale);
  console.log("✅ English Female audio file generated:", bufEnFemale.length, "bytes");
}

testEdgeTTS().catch(console.error);
