import type { Metadata } from "next";
import JapaneseLanguagePageClient from "@/components/JapaneseLanguagePageClient";

export const metadata: Metadata = {
  title:
    "Unleash Your Potential with Tuitioned: Mastering Japanese Online | Tuitioned",
  description:
    "Learn Japanese online with qualified Tuitioned tutors. Beginner to Advanced courses covering Hiragana, Katakana, Kanji, and JLPT (N5–N1), BJT, JEF, and J-Test certification prep.",
};

export default function JapaneseLanguagePage() {
  return <JapaneseLanguagePageClient />;
}
