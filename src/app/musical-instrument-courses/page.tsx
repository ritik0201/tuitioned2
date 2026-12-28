import type { Metadata } from "next";
import MusicalInstrumentCoursesPageClient from "@/components/MusicalInstrumentCoursesPageClient";

export const metadata: Metadata = {
  title:
    "Strings, Keys, and Beats: Musical Instruments Courses | Tuitioned",
  description:
    "Live 1-on-1 online music courses at Tuitioned in Guitar, Keyboard, Flute, Drums, and Violin for beginners to advanced musicians. Book a free trial class.",
};

export default function MusicalInstrumentCoursesPage() {
  return <MusicalInstrumentCoursesPageClient />;
}
