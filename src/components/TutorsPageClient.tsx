"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  ExternalLink,
  GraduationCap,
  Search,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import Navbar from "@/components/Navbar";

type TutorCategory = "math" | "science" | "languages" | "humanities";

interface TutorProfile {
  id: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
  photo?: string;
  profileUrl?: string;
  categories: TutorCategory[];
  subjects: string[];
  highlight?: string;
  bg: string;
  badgeBg: string;
}

const TUTOR_PROFILES: TutorProfile[] = [
  {
    id: "alka-mishra",
    name: "Alka Mishra",
    role: "Math Tutor",
    bio: "Helps students learn Math in a simpler, calmer, and more effective way.",
    initials: "AM",
    photo: "/tutors/Dr-ALka-mishra.webp",
    profileUrl: "https://tuition-ed.com/tutors/alka-mishra/",
    categories: ["math"],
    subjects: ["Mathematics", "Elementary & Middle School Math"],
    highlight: "M.Sc. Math · B.Ed · 6+ Yrs Experience",
    bg: "bg-lav2",
    badgeBg: "bg-lav",
  },
  {
    id: "amrit",
    name: "Amrit",
    role: "High School Math, Chemistry",
    bio: "Helps high school students strengthen problem solving and concept clarity in Math and Chemistry.",
    initials: "AS",
    photo: "/tutors/amrit-tutor.webp",
    categories: ["math", "science"],
    subjects: ["High School Math", "AP Chemistry", "Physics"],
    highlight: "B.Tech, DTU · 99.7%ile JEE Main",
    bg: "bg-[#FFF4CC]",
    badgeBg: "bg-gold",
  },
  {
    id: "rakshit",
    name: "Rakshit",
    role: "Math Tutor",
    bio: "Makes Math and analytical concepts easier to understand through simple, step-by-step teaching.",
    initials: "RK",
    photo: "/tutors/Rakshit-tutor.webp",
    categories: ["math"],
    subjects: ["Mathematics", "Algebra", "Analytical Reasoning"],
    highlight: "B.Tech, DTU · Visual Math Specialist",
    bg: "bg-white",
    badgeBg: "bg-[#BAE6FD]",
  },
  {
    id: "aditya-singh",
    name: "Aditya Singh",
    role: "Physics Tutor",
    bio: "Supports students with concept clarity, doubt solving, and structured Physics learning.",
    initials: "AS",
    profileUrl: "https://tuition-ed.com/tutors/adiya-singh/",
    categories: ["science"],
    subjects: ["Physics", "Doubt Solving", "K-12 Science"],
    highlight: "Structured Physics Mentor",
    bg: "bg-[#ECFCCB]",
    badgeBg: "bg-[#A3FF66]",
  },
  {
    id: "harshini-chundawat",
    name: "Harshini Chundawat",
    role: "Biology, Chemistry, English, German",
    bio: "Teaches with an organized and supportive approach that helps students build confidence across subjects.",
    initials: "HC",
    profileUrl: "https://tuition-ed.com/tutors/harshini-chundawat/",
    categories: ["science", "languages"],
    subjects: ["Biology", "Chemistry", "English", "German"],
    highlight: "Multi-Subject STEM & Language Tutor",
    bg: "bg-white",
    badgeBg: "bg-[#FBCFE8]",
  },
  {
    id: "anand",
    name: "Anand",
    role: "English and French Tutor",
    bio: "Helps students improve grammar, speaking, writing, and exam preparation in a supportive learning environment.",
    initials: "AN",
    categories: ["languages"],
    subjects: ["English", "French", "Grammar & Exam Prep"],
    highlight: "Bilingual Language Coach",
    bg: "bg-lav2",
    badgeBg: "bg-lav",
  },
  {
    id: "aatika-khan",
    name: "Aatika Khan",
    role: "Spanish C1",
    bio: "Supports students with personalized Spanish lessons for school, travel, work, and general learning goals.",
    initials: "AK",
    profileUrl: "/tutors/aatika-khan",
    categories: ["languages"],
    subjects: ["Spanish (Up to C1)", "Conversational & School Spanish"],
    highlight: "C1 Certified Spanish Tutor",
    bg: "bg-[#FFF4CC]",
    badgeBg: "bg-gold",
  },
  {
    id: "aditi-yadav",
    name: "Aditi Yadav",
    role: "German Tutor",
    bio: "Creates engaging learning experiences that help students grow with confidence and curiosity.",
    initials: "AY",
    profileUrl: "https://tuition-ed.com/tutors/aditi-yadav-german-tutor/",
    categories: ["languages"],
    subjects: ["German", "Academic Content Review"],
    highlight: "Co-Founder · M.A. German (JNU)",
    bg: "bg-[#ECFCCB]",
    badgeBg: "bg-[#A3FF66]",
  },
  {
    id: "aman-negi",
    name: "Aman Negi",
    role: "Guitar Tutor",
    bio: "Guides students from beginner basics to stronger playing confidence through live music lessons.",
    initials: "AN",
    profileUrl: "https://tuition-ed.com/tutors/manan-negi/",
    categories: ["humanities"],
    subjects: ["Guitar", "Beginner to Intermediate Music"],
    highlight: "Live Online Music Instructor",
    bg: "bg-[#FBCFE8]/45",
    badgeBg: "bg-[#FBCFE8]",
  },
  {
    id: "parminder-kaur",
    name: "Parminder Kaur",
    role: "Math Tutor",
    bio: "I have taught across various boards including CBSE, ICSE, IB, IGCSE as well as British, American, UAE, UK, Singapore and Hong Kong curriculums.",
    initials: "PK",
    profileUrl: "https://tuition-ed.com/tutors/math-parminder-kaur/",
    categories: ["math"],
    subjects: ["Mathematics", "IB / IGCSE / CBSE / US / UK"],
    highlight: "Global Curricula Math Specialist",
    bg: "bg-white",
    badgeBg: "bg-[#BAE6FD]",
  },
  {
    id: "hemalatha-delampady",
    name: "Hemalatha Delampady",
    role: "Physics, Chemistry and Mathematics",
    bio: "I have 23 years of teaching experience PCM subjects for grades from 9th to 12th.",
    initials: "HD",
    profileUrl: "https://tuition-ed.com/tutors/hemalatha-delampady/",
    categories: ["math", "science"],
    subjects: ["Physics", "Chemistry", "Mathematics (Grades 9–12)"],
    highlight: "23 Years Teaching Experience",
    bg: "bg-lav2",
    badgeBg: "bg-lav",
  },
  {
    id: "sirisha-jonnadula",
    name: "Sirisha Jonnadula",
    role: "Maths, English and Science Tutor",
    bio: "I teach full syllabus from kindergarten to 7th grade and math and english to 7th to 10th grade.",
    initials: "SJ",
    profileUrl: "https://tuition-ed.com/tutors/sirisha-jonnadula/",
    categories: ["math", "science", "languages"],
    subjects: ["Grades K–7 All Core", "Grades 7–10 Math & English"],
    highlight: "K–10 Multi-Subject Educator",
    bg: "bg-[#FFF4CC]",
    badgeBg: "bg-gold",
  },
  {
    id: "neha-kumari",
    name: "Neha Kumari",
    role: "Math and Science Tutor",
    bio: "Teaching both national and international curriculum for 5 years.",
    initials: "NK",
    profileUrl: "https://tuition-ed.com/tutors/neha-kumari/",
    categories: ["math", "science"],
    subjects: ["Mathematics", "Science", "International Curricula"],
    highlight: "5 Years Experience",
    bg: "bg-[#ECFCCB]",
    badgeBg: "bg-[#A3FF66]",
  },
  {
    id: "pramod-yadav",
    name: "Pramod Yadav",
    role: "Mathematics and Physics Tutor",
    bio: "I am teaching both national and international curriculums and exam preparation for 25 years.",
    initials: "PY",
    profileUrl: "https://tuition-ed.com/tutors/pramod-yadav/",
    categories: ["math", "science"],
    subjects: ["Mathematics", "Physics", "Exam Preparation"],
    highlight: "25 Years Teaching Experience",
    bg: "bg-white",
    badgeBg: "bg-[#BAE6FD]",
  },
  {
    id: "dr-k-pushpalatha",
    name: "Dr K Pushpalatha",
    role: "Chemistry Tutor",
    bio: "I have 38 years of teaching experience. I teach to degree class, 11 and 12th students regular syllabus and for competitive exam.",
    initials: "KP",
    profileUrl: "https://tuition-ed.com/tutors/dr-k-pushpalatha/",
    categories: ["science"],
    subjects: ["Chemistry (Grade 11–12)", "Degree Level", "Competitive Exams"],
    highlight: "38 Years Teaching Experience",
    bg: "bg-[#FFF4CC]",
    badgeBg: "bg-gold",
  },
  {
    id: "azra-saifi",
    name: "Azra Saifi",
    role: "Mathematics Tutor",
    bio: "I am a skilled teacher with a Bachelor of Education (B.Ed.) degree and strong expertise in child-centred teaching methods.",
    initials: "AZ",
    profileUrl: "https://tuition-ed.com/tutors/azra-saifi/",
    categories: ["math"],
    subjects: ["Mathematics", "Child-Centred Pedagogy"],
    highlight: "B.Ed. · Elementary & Middle Math",
    bg: "bg-lav2",
    badgeBg: "bg-lav",
  },
  {
    id: "tanuja-lalwani",
    name: "Tanuja Lalwani",
    role: "Mathematics Tutor",
    bio: "I have 10 years of teaching experience from Grades 1 to 8. I teach CBSE and ICSE, as well as British and American curricula.",
    initials: "TL",
    profileUrl: "https://tuition-ed.com/tutors/math-tanuja-lalwani/",
    categories: ["math"],
    subjects: ["Mathematics (Grades 1–8)", "CBSE · ICSE · UK · US"],
    highlight: "10 Years Teaching Experience",
    bg: "bg-[#ECFCCB]",
    badgeBg: "bg-[#A3FF66]",
  },
  {
    id: "mohammed-ali-sahib",
    name: "Mohammed Ali Sahib",
    role: "Arabic Tutor",
    bio: "I have teaching experience of 4 years Grade 1-12th grade.",
    initials: "MA",
    profileUrl: "https://tuition-ed.com/tutors/mohammedali-shihab/",
    categories: ["languages"],
    subjects: ["Arabic (Grades 1–12)", "Reading & Conversation"],
    highlight: "4 Years Teaching Experience",
    bg: "bg-white",
    badgeBg: "bg-[#FEF08A]",
  },
  {
    id: "jagroop-kaur",
    name: "Jagroop Kaur",
    role: "Mathematics Tutor",
    bio: "I teach mathematics from 6th grade to 12th grade.",
    initials: "JK",
    profileUrl: "https://tuition-ed.com/tutors/math-jagroop-kaur/",
    categories: ["math"],
    subjects: ["Mathematics (Grades 6–12)", "Middle & High School"],
    highlight: "Grades 6–12 Math Specialist",
    bg: "bg-lav2",
    badgeBg: "bg-lav",
  },
  {
    id: "suman-sharma",
    name: "Suman Sharma",
    role: "Business studies, economics, history, geography",
    bio: "I teach all subjects up to Grade 8, Economics, Business studies, etc to grade 9–10.",
    initials: "SS",
    profileUrl: "https://tuition-ed.com/tutors/suman-sharma/",
    categories: ["humanities"],
    subjects: ["Business Studies", "Economics", "History", "Geography"],
    highlight: "Grades 1–10 Humanities & Commerce",
    bg: "bg-[#FFF4CC]",
    badgeBg: "bg-gold",
  },
];

const FILTER_TABS = [
  { id: "all", label: "All Tutors (20)" },
  { id: "math", label: "Mathematics" },
  { id: "science", label: "Science (Physics, Chem, Bio)" },
  { id: "languages", label: "English & Languages" },
  { id: "humanities", label: "Humanities, Business & Music" },
] as const;

const MARQUEE_ITEMS = [
  "MEET OUR VERIFIED TUITIONED EDUCATORS",
  "MATH · PHYSICS · CHEMISTRY · BIOLOGY",
  "ENGLISH · GERMAN · FRENCH · SPANISH · ARABIC",
  "BUSINESS STUDIES · ECONOMICS · GUITAR",
  "US · UK · IGCSE · IB · CBSE · ICSE CURRICULA",
  "LIVE 1-ON-1 ONLINE SESSIONS",
];

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function TutorsPageClient() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTutor, setSelectedTutor] = useState<TutorProfile | null>(null);

  const filteredTutors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TUTOR_PROFILES.filter((tutor) => {
      const matchesCat =
        activeCategory === "all" ||
        tutor.categories.includes(activeCategory as TutorCategory);
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        tutor.name.toLowerCase().includes(q) ||
        tutor.role.toLowerCase().includes(q) ||
        tutor.bio.toLowerCase().includes(q) ||
        tutor.subjects.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-cream font-sans text-ink">
      <Navbar />

      {/* Hero Section */}
      <header className="relative overflow-hidden rounded-b-[40px] bg-dark pt-10 pb-16 text-white md:pt-14 md:pb-20">
        <div className="hero-dot-glow pointer-events-none absolute inset-0" />

        <div className="relative z-10 mx-auto w-full max-w-[1120px] px-5">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-[#aeb8b1]"
          >
            <Link href="/" className="underline hover:text-white">
              Home
            </Link>
            <span>»</span>
            <span className="text-[#FEF08A]">Our Tutors</span>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  VERIFIED FACULTY
                </span>
                <span>Top STEM, Language &amp; Enrichment Educators</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[56px]">
                Our{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Tutors
                </span>
              </h1>

              <p className="mt-4 max-w-[620px] text-lg leading-relaxed text-[#cfd7d1]">
                Meet the tutors who support Tuitioned students through live
                online classes.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnCoral}
                >
                  <span>Match Me With a Tutor</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a href="#tutor-directory" className={btnLav}>
                  Browse All {TUTOR_PROFILES.length} Profiles
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-4">
              <div className="rounded-2xl border-2 border-[#2a332e] bg-[#161e1a] p-4">
                <div className="text-2xl font-extrabold text-[#FEF08A]">
                  20+
                </div>
                <div className="mt-1 text-xs font-medium text-[#aeb8b1]">
                  Featured Specialists
                </div>
              </div>
              <div className="rounded-2xl border-2 border-[#2a332e] bg-[#161e1a] p-4">
                <div className="text-2xl font-extrabold text-[#A3FF66]">
                  38 Yrs
                </div>
                <div className="mt-1 text-xs font-medium text-[#aeb8b1]">
                  Up to Experience
                </div>
              </div>
              <div className="rounded-2xl border-2 border-[#2a332e] bg-[#161e1a] p-4">
                <div className="text-2xl font-extrabold text-[#BAE6FD]">
                  1-on-1
                </div>
                <div className="mt-1 text-xs font-medium text-[#aeb8b1]">
                  Live Online Classes
                </div>
              </div>
              <div className="rounded-2xl border-2 border-[#2a332e] bg-[#161e1a] p-4">
                <div className="text-2xl font-extrabold text-[#FBCFE8]">
                  10+
                </div>
                <div className="mt-1 text-xs font-medium text-[#aeb8b1]">
                  Global Curricula
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Dark Marquee Ribbon */}
      <div className="ribbon" aria-hidden="true">
        <div>
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`}>{item}</span>
          ))}
        </div>
      </div>

      {/* Filterable Tutor Directory */}
      <section id="tutor-directory" className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          {/* Controls Bar */}
          <div className="mb-8 space-y-4 rounded-[20px] border-2 border-line bg-white p-5 shadow-[5px_5px_0_#16130f]">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative flex-1 lg:max-w-[380px]">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tutor, subject, or curriculum..."
                  aria-label="Search tutors"
                  className="w-full rounded-xl border-2 border-line bg-cream py-2.5 pr-4 pl-10 text-sm font-semibold text-ink placeholder:text-muted focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {FILTER_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveCategory(tab.id)}
                    className={`cursor-pointer rounded-full border-2 border-line px-3.5 py-1.5 text-xs font-extrabold transition ${
                      activeCategory === tab.id
                        ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                        : "bg-cream text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredTutors.length === 0 ? (
            <div className="rounded-[20px] border-2 border-line bg-white p-10 text-center shadow-[5px_5px_0_#16130f]">
              <p className="text-base font-bold text-ink">
                No tutors match &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("all");
                }}
                className={`${btnLav} mt-4 text-sm`}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTutors.map((tutor) => (
                <article
                  key={tutor.id}
                  className={`flex flex-col justify-between rounded-[20px] border-2 border-line ${tutor.bg} p-5 shadow-[5px_5px_0_#16130f] transition hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#16130f]`}
                >
                  <div>
                    <div className="mb-4 flex items-center gap-3.5">
                      {tutor.photo ? (
                        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-line bg-white shadow-[2.5px_2.5px_0_#16130f]">
                          <img
                            src={tutor.photo}
                            alt={tutor.name}
                            className="h-full w-full object-cover object-top"
                            loading="lazy"
                          />
                        </div>
                      ) : (
                        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border-2 border-line bg-white text-xl font-extrabold tracking-tight text-ink shadow-[2.5px_2.5px_0_#16130f]">
                          {tutor.initials}
                        </div>
                      )}

                      <div>
                        <h2 className="text-xl font-extrabold leading-tight tracking-tight text-ink">
                          {tutor.name}
                        </h2>
                        <span
                          className={`mt-1 inline-block rounded-full border border-line ${tutor.badgeBg} px-2.5 py-0.5 text-[11px] font-extrabold text-ink`}
                        >
                          {tutor.role}
                        </span>
                      </div>
                    </div>

                    {tutor.highlight && (
                      <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-lg border border-line/15 bg-white/80 px-2.5 py-1 text-[11px] font-bold text-ink">
                        <Award className="h-3.5 w-3.5 text-[#FF4422]" />
                        <span>{tutor.highlight}</span>
                      </div>
                    )}

                    <p className="text-sm leading-relaxed text-ink/85">
                      {tutor.bio}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-black/10 pt-3.5">
                    {tutor.profileUrl?.startsWith("/") ? (
                      <Link
                        href={tutor.profileUrl}
                        className="inline-flex items-center gap-1.5 rounded-full border-2 border-line bg-white px-3.5 py-1.5 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f] transition hover:bg-ink hover:text-white"
                      >
                        <span>View Profile</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedTutor(tutor)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-line bg-white px-3.5 py-1.5 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f] transition hover:bg-ink hover:text-white"
                      >
                        <span>View Profile</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}

                    <a
                      href="https://new.tuition-ed.com/get-a-free-trial"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-extrabold text-blue underline underline-offset-2"
                    >
                      Book Trial
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-graph-paper-blue py-16">
        <div className="mx-auto w-full max-w-[820px] px-5 text-center">
          <div className="rounded-[22px] border-2 border-line bg-white p-8 shadow-[8px_8px_0_#16130f] sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
              <Users className="h-3.5 w-3.5 text-[#FF4422]" />
              Personalized 1-on-1 Tutor Matching
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Want Us to Pair Your Child With the{" "}
              <span className="font-serif italic font-normal text-blue">
                Right Mentor?
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-[540px] text-[15px] text-muted">
              Book a free live trial class and our academic team will match
              your child by grade level, subject, and school curriculum.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3.5">
              <a
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
                className={btnCoral}
              >
                <span>Book a Free Trial Session</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <Link href="/contact-us" className={btnLav}>
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Tutor Profile Modal */}
      <AnimatePresence>
        {selectedTutor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
            onClick={() => setSelectedTutor(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-[520px] overflow-hidden rounded-[22px] border-2 border-line bg-white shadow-[10px_10px_0_#16130f]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b-2 border-line bg-cream px-5 py-3.5">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-ink">
                  <GraduationCap className="h-4 w-4 text-blue" />
                  <span>Tuitioned Educator Profile</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedTutor(null)}
                  aria-label="Close profile modal"
                  className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border-2 border-line bg-white text-ink transition hover:bg-[#FF4422] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4">
                  {selectedTutor.photo ? (
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-line bg-cream shadow-[3px_3px_0_#16130f]">
                      <img
                        src={selectedTutor.photo}
                        alt={selectedTutor.name}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  ) : (
                    <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl border-2 border-line bg-lav2 text-2xl font-extrabold text-ink shadow-[3px_3px_0_#16130f]">
                      {selectedTutor.initials}
                    </div>
                  )}

                  <div>
                    <h3 className="text-2xl font-extrabold text-ink">
                      {selectedTutor.name}
                    </h3>
                    <span
                      className={`mt-1 inline-block rounded-full border border-line ${selectedTutor.badgeBg} px-3 py-0.5 text-xs font-extrabold text-ink`}
                    >
                      {selectedTutor.role}
                    </span>
                    {selectedTutor.highlight && (
                      <div className="mt-1.5 text-xs font-bold text-muted">
                        {selectedTutor.highlight}
                      </div>
                    )}
                  </div>
                </div>

                <p className="mt-5 rounded-xl border border-line/15 bg-cream p-4 text-sm leading-relaxed text-ink">
                  {selectedTutor.bio}
                </p>

                <div className="mt-4">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-muted">
                    <BookOpen className="h-3.5 w-3.5 text-blue" />
                    <span>Subjects &amp; Focus Areas</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedTutor.subjects.map((sub) => (
                      <span
                        key={sub}
                        className="rounded-full border border-line bg-white px-3 py-1 text-xs font-bold text-ink shadow-[1.5px_1.5px_0_#16130f]"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t-2 border-line pt-4">
                  <a
                    href="https://new.tuition-ed.com/get-a-free-trial"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${btnCoral} flex-1 text-sm`}
                  >
                    <span>Book Free Trial with {selectedTutor.name}</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  {selectedTutor.profileUrl &&
                    (selectedTutor.profileUrl.startsWith("/") ? (
                      <Link
                        href={selectedTutor.profileUrl}
                        className="inline-flex items-center gap-1.5 rounded-xl border-2 border-line bg-white px-3.5 py-2.5 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f] hover:bg-cream"
                      >
                        <span>Full Profile</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <a
                        href={selectedTutor.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border-2 border-line bg-white px-3.5 py-2.5 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f] hover:bg-cream"
                      >
                        <span>Profile Link</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dark Footer */}
      <footer className="border-t-2 border-line bg-[#111111] pb-10 text-sm text-[#aeb8b1]">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h4 className="mb-3 font-bold text-white">Tuitioned</h4>
              <p className="leading-relaxed">
                Live 1-on-1 online tutoring from India across K-12 Math,
                Science, English, Languages, and Humanities.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Tutoring Programs</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/math" className="underline hover:text-white">
                    Online Math Tutors
                  </Link>
                </li>
                <li>
                  <Link href="/science" className="underline hover:text-white">
                    Online Science Tutors
                  </Link>
                </li>
                <li>
                  <Link href="/english" className="underline hover:text-white">
                    Online English Tutors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/igcse-tutors"
                    className="underline hover:text-white"
                  >
                    IGCSE Tutors
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Explore</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/tutors" className="underline hover:text-white">
                    Our Tutors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/k-12-tutoring"
                    className="underline hover:text-white"
                  >
                    K-12 Tutoring
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-summer-camp"
                    className="underline hover:text-white"
                  >
                    Online Summer Camps
                  </Link>
                </li>
                <li>
                  <Link
                    href="/review-board"
                    className="underline hover:text-white"
                  >
                    Academic Review Board
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Support &amp; Legal</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/reviews" className="underline hover:text-white">
                    Tuitioned Reviews
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact-us"
                    className="underline hover:text-white"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/complaint-redressal"
                    className="underline hover:text-white"
                  >
                    Complaint Redressal
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="underline hover:text-white">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-[#2a332e] pt-6 sm:flex-row sm:items-end">
            <div className="text-[clamp(38px,8vw,88px)] font-bold leading-none tracking-[-0.04em] text-white">
              Tuition
              <span className="font-serif italic font-normal text-[#FF4422]">
                ed.
              </span>
            </div>
            <div className="text-xs text-[#8f9a93]">
              © 2026 Tuitioned. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
