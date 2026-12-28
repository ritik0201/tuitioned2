import type { Metadata } from "next";
import ArtAndCraftCoursesPageClient from "@/components/ArtAndCraftCoursesPageClient";

export const metadata: Metadata = {
  title:
    "Crafting Dreams: Unleash Your Creativity with Art and Crafts | Tuitioned",
  description:
    "Explore live 1-on-1 online Art and Crafts courses at Tuitioned — Drawing, Sketching, Origami, and Oil Painting with personalized guidance and a free trial class.",
};

export default function ArtAndCraftCoursesPage() {
  return <ArtAndCraftCoursesPageClient />;
}
