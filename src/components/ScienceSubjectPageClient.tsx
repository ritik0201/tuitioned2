"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Atom,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Compass,
  Dna,
  FileText,
  FlaskConical,
  Globe,
  GraduationCap,
  HeartHandshake,
  Laptop,
  LineChart,
  Microscope,
  MousePointer2,
  ShieldCheck,
  Sparkles,
  Sprout,
  UserCheck,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import Navbar from "@/components/Navbar";

export type ScienceSubjectKey = "biology" | "chemistry" | "physics";

interface FeatureItem {
  num: string;
  title: string;
  desc: string;
  icon: LucideIcon;
  bg: string;
  badge: string;
}

interface PathwayItem {
  num: string;
  group: "k12" | "exams" | "advanced";
  title: string;
  desc: string;
  icon: LucideIcon;
  bg: string;
  pill: string;
}

interface BenefitItem {
  num: string;
  title: string;
  desc: string;
  bg: string;
  badge: string;
}

interface SubjectConfig {
  key: ScienceSubjectKey;
  subjectName: string;
  verbHeadlinePrefix: string;
  accentColor: string;
  accentClass: string;
  heroBadge: string;
  heroImage: string;
  heroImageContain?: boolean;
  heroImageAlt: string;
  welcomeCopy: string;
  philosophyCopy: string;
  joinCopy: string;
  featuresIntro: string;
  features: FeatureItem[];
  pathwaysIntro: string;
  pathways: PathwayItem[];
  tutorIntro: string;
  tutorSecondary: string;
  benefitsHeading: string;
  benefits: BenefitItem[];
  startHeading: string;
  startIntro: string;
  startSteps: {
    step: string;
    title: string;
    desc: string;
    icon: LucideIcon;
    bg: string;
    badge: string;
    actionLabel: string;
    actionHref: string;
    external?: boolean;
  }[];
  commitmentHeadline: string;
  commitmentCopy1: string;
  commitmentCopy2: string;
  heroScenes: {
    id: string;
    gridBg: string;
    pillText: string;
    subText: string;
    cursorText: string;
    cursorBg: string;
  }[];
  marqueeItems: string[];
  pathwayBadgeIcon: LucideIcon;
}

const SUBJECT_CONFIGS: Record<ScienceSubjectKey, SubjectConfig> = {
  biology: {
    key: "biology",
    subjectName: "Biology",
    verbHeadlinePrefix: "Explore",
    accentColor: "#A3FF66",
    accentClass: "text-[#A3FF66]",
    heroBadge: "Enjoy a free trial on an exclusive Biology course",
    heroImage: "/illustrations/biology-tutoring.jpg",
    heroImageAlt: "Online Biology Tutoring with Tuitioned",
    welcomeCopy:
      "Welcome to Tuitioned, where we transform biology into an immersive and enriching journey! Embark on a personalized learning path tailored to your unique needs and aspirations. Dive into the fascinating world of biology with us, offering bespoke guidance and support for every concept and problem.",
    philosophyCopy:
      "We are firm believers that everyone can excel in biology with the right guidance and resources. Our tutors are dedicated to making biology accessible, engaging, and enjoyable for all, regardless of their level of proficiency. We provide a learning environment that stimulates curiosity, promotes critical thinking, and fosters a deep appreciation for the beauty and complexity of biology.",
    joinCopy:
      "Revolutionize the way you learn biology with Tuitioned! Our online tutors are ready to guide you on your biological journey. Join us today and unlock your biological potential.",
    featuresIntro:
      "At Tuitioned, we offer a range of features designed to provide an optimal online biology learning experience:",
    features: [
      {
        num: "01",
        title: "One-to-One Biology Tutoring",
        desc: "Experience the benefit of personalized online tutoring, where our biology tutors focus entirely on you. They adapt to your learning pace, ensuring that you fully understand each biological concept before moving on to the next.",
        icon: UserCheck,
        bg: "bg-white",
        badge: "bg-[#A3FF66]",
      },
      {
        num: "02",
        title: "Comprehensive Biology Curriculum",
        desc: "Gain access to a curriculum that aligns with global educational standards, including those of the US, UK, CBSE, ICSE, Cambridge, Australia, Canada, and Gulf regions. This ensures that you’re always learning what’s relevant and necessary in the world of biology.",
        icon: Globe,
        bg: "bg-lav2",
        badge: "bg-lav",
      },
      {
        num: "03",
        title: "Customized Biology Learning Plan",
        desc: "Each student receives a learning plan designed to address their individual challenges and inspire a love for the world of life and science. This plan is flexible and evolves as you progress in your biology learning journey.",
        icon: Compass,
        bg: "bg-[#FFF4CC]",
        badge: "bg-gold",
      },
      {
        num: "04",
        title: "Qualified and Experienced Biology Tutors",
        desc: "Our tutors are not just academically qualified with advanced degrees; they bring over 100+ hours of biology tutoring experience. They blend their passion for teaching with extensive subject expertise to make learning biology an engaging experience.",
        icon: GraduationCap,
        bg: "bg-[#ECFCCB]",
        badge: "bg-[#A3FF66]",
      },
      {
        num: "05",
        title: "Private Online Biology Sessions",
        desc: "Enjoy learning in a secure, distraction-free setting, perfect for focused learning. These private sessions allow you to ask questions freely and get immediate feedback from our biology tutors.",
        icon: ShieldCheck,
        bg: "bg-white",
        badge: "bg-[#BAE6FD]",
      },
      {
        num: "06",
        title: "Advanced Interactive Biology Learning Tools",
        desc: "Utilize tools such as digital whiteboards, screen sharing, and live chat to enhance your grasp of complex biological concepts. These tools make learning interactive and fun.",
        icon: Laptop,
        bg: "bg-[#FBCFE8]/45",
        badge: "bg-[#FBCFE8]",
      },
      {
        num: "07",
        title: "Comprehensive Progress Tracking",
        desc: "Benefit from regular progress reports that highlight your strengths and areas for improvement in biology. Parents can also choose to be involved in this process, fostering a supportive and collaborative educational experience.",
        icon: LineChart,
        bg: "bg-lav2",
        badge: "bg-lav",
      },
      {
        num: "08",
        title: "Inclusive and Nurturing Biology Learning Community",
        desc: "Join a community where diversity is celebrated and every student feels a sense of belonging. We believe that learning biology is more enjoyable when you’re part of a community that supports and encourages you.",
        icon: Users,
        bg: "bg-[#FFF4CC]",
        badge: "bg-gold",
      },
    ],
    pathwaysIntro:
      "At Tuitioned, we offer a variety of learning pathways to cater to students at different stages of their biology journey:",
    pathways: [
      {
        num: "01",
        group: "k12",
        title: "Elementary Biology",
        desc: "Start with the fundamentals, engaging in interactive activities that introduce basic concepts of life and its processes.",
        icon: Sprout,
        bg: "bg-[#ECFCCB]",
        pill: "bg-[#A3FF66]",
      },
      {
        num: "02",
        group: "k12",
        title: "Middle School Biology",
        desc: "Delve into more complex subjects such as cell biology, genetics, and ecology. This pathway lays a solid foundation for future learning.",
        icon: Microscope,
        bg: "bg-white",
        pill: "bg-[#BAE6FD]",
      },
      {
        num: "03",
        group: "k12",
        title: "High School Biology",
        desc: "Tackle advanced topics including evolution, human anatomy, and molecular biology. This pathway prepares you for exams and further studies.",
        icon: Dna,
        bg: "bg-lav2",
        pill: "bg-lav",
      },
      {
        num: "04",
        group: "exams",
        title: "AP Biology",
        desc: "Prepare for AP exams with specialized guidance and resources tailored to these rigorous tests.",
        icon: Award,
        bg: "bg-[#FFF4CC]",
        pill: "bg-gold",
      },
      {
        num: "05",
        group: "advanced",
        title: "College Biology",
        desc: "Navigate both introductory and advanced college-level biology courses with comprehensive support and expertise from our tutors.",
        icon: GraduationCap,
        bg: "bg-white",
        pill: "bg-[#FBCFE8]",
      },
      {
        num: "06",
        group: "advanced",
        title: "Applied Biology",
        desc: "Explore the practical applications of biology in real-world scenarios. This includes subjects like Microbiology, Genetics, Ecology, and Evolutionary Biology.",
        icon: BookOpen,
        bg: "bg-[#ECFCCB]",
        pill: "bg-[#A3FF66]",
      },
      {
        num: "07",
        group: "advanced",
        title: "Molecular Biology",
        desc: "Understand the concepts of molecular biology and how they are used to explain the behavior of cells and organisms.",
        icon: Dna,
        bg: "bg-lav2",
        pill: "bg-lav",
      },
      {
        num: "08",
        group: "exams",
        title: "SAT Biology",
        desc: "Get specialized guidance and resources tailored for SAT biology preparation from our online tutors.",
        icon: CheckCircle2,
        bg: "bg-[#FFF4CC]",
        pill: "bg-gold",
      },
    ],
    tutorIntro:
      "At Tuitioned, we take pride in our team of highly qualified and experienced tutors. They are the backbone of our platform, providing exceptional biology instruction to our students. Our tutors are not just academically qualified with advanced degrees; they bring over 100+ hours of tutoring experience. They blend their enthusiasm for teaching with extensive subject expertise to make learning biology an engaging experience.",
    tutorSecondary:
      "Each tutor is carefully selected through a rigorous process that assesses their academic qualifications, teaching experience, and passion for education. They come from diverse backgrounds and are committed to helping each student achieve their academic goals and develop a love for learning biology.",
    benefitsHeading: "Biology Tutoring",
    benefits: [
      {
        num: "01",
        title: "Achieve a Profound Understanding and Mastery of Biology Concepts",
        desc: "Through personalized attention from your tutor, you can achieve a deep understanding of biology concepts. Our tutors ensure that you not only know how to solve problems but also understand the underlying concepts.",
        bg: "bg-white",
        badge: "bg-[#A3FF66]",
      },
      {
        num: "02",
        title: "Build Your Confidence in Biology",
        desc: "Our instruction is tailored to your individual learning style, which helps build your confidence in biology. As you progress, you’ll find yourself tackling problems with increased confidence and ease.",
        bg: "bg-lav2",
        badge: "bg-lav",
      },
      {
        num: "03",
        title: "Enjoy the Flexibility and Convenience of Learning",
        desc: "With Tuitioned, you can learn biology at your own pace and schedule, from any location. This flexibility ensures that you can learn in a stress-free environment, at a time that’s convenient for you.",
        bg: "bg-[#FFF4CC]",
        badge: "bg-gold",
      },
      {
        num: "04",
        title: "Receive Effective, High-Quality Biology Instruction",
        desc: "Our tutors are committed to providing effective, high-quality instruction. Despite being more affordable than traditional tutoring, the quality of instruction at Tuitioned is top-notch.",
        bg: "bg-[#ECFCCB]",
        badge: "bg-[#BAE6FD]",
      },
    ],
    startHeading: "Start Your Biology Journey with",
    startIntro:
      "Ready to embark on your personalized biology learning journey? Here’s how you can get started with Tuitioned:",
    startSteps: [
      {
        step: "01",
        title: "Download the Syllabus",
        desc: "Obtain a comprehensive overview of our curriculum by downloading the syllabus. This will give you a clear idea of what to expect from our biology tutoring platform.",
        icon: FileText,
        bg: "bg-white",
        badge: "bg-[#FEF08A]",
        actionLabel: "Explore Curriculum",
        actionHref: "/us-curriculum",
      },
      {
        step: "02",
        title: "Book a Free Trial",
        desc: "Experience our platform firsthand by booking a free trial. This will give you a chance to interact with our tutors and explore our learning tools.",
        icon: Calendar,
        bg: "bg-lav2",
        badge: "bg-[#A3FF66]",
        actionLabel: "Claim Free Trial",
        actionHref: "https://new.tuition-ed.com/get-a-free-trial",
        external: true,
      },
      {
        step: "03",
        title: "Join Us Now",
        desc: "Ready to dive into the captivating world of biology? Join us now and start your learning journey today! Contact us Today at Tuitioned.",
        icon: HeartHandshake,
        bg: "bg-[#FFF4CC]",
        badge: "bg-lav",
        actionLabel: "Contact Us Today",
        actionHref: "/contact-us",
      },
    ],
    commitmentHeadline: "Biological Potential",
    commitmentCopy1:
      "At Tuitioned, we believe that everyone can excel in biology with the right guidance and resources. Our mission is to make biology accessible, engaging, and enjoyable for all, regardless of their level of proficiency. We are committed to providing a learning environment that nurtures curiosity, encourages critical thinking, and fosters a deep appreciation for the beauty and complexity of biology.",
    commitmentCopy2:
      "Whether you’re a beginner looking to understand the basics, a high school student preparing for your AP exams, or a college student navigating advanced biology courses, Tuitioned is here to support you every step of the way with our online tutoring.",
    heroScenes: [
      {
        id: "bio-lime",
        gridBg: "#A3FF66",
        pillText: "Free Biology Trial Class",
        subText: "Elementary, Middle, High School & AP Biology",
        cursorText: "100+ Hrs Experienced Tutors",
        cursorBg: "#FF4422",
      },
      {
        id: "bio-lav",
        gridBg: "#d9c9ff",
        pillText: "US · UK · CBSE · ICSE · IB",
        subText: "Cell Biology, Genetics, Ecology & Molecular Bio",
        cursorText: "Digital Whiteboards",
        cursorBg: "#1f4fff",
      },
      {
        id: "bio-gold",
        gridBg: "#FEF08A",
        pillText: "1-on-1 Personalized Path",
        subText: "Progress reports & flexible global scheduling",
        cursorText: "AP & SAT Biology Prep",
        cursorBg: "#059669",
      },
    ],
    marqueeItems: [
      "EXPLORE BIOLOGY WITH TUITIONED",
      "ONE-TO-ONE ONLINE BIOLOGY TUTORING",
      "ELEMENTARY · MIDDLE · HIGH SCHOOL · AP BIOLOGY",
      "COLLEGE · APPLIED · MOLECULAR · SAT BIOLOGY",
      "US · UK · CBSE · ICSE · CAMBRIDGE · AUSTRALIA · CANADA · GULF",
      "FREE TRIAL ON EXCLUSIVE BIOLOGY COURSE",
    ],
    pathwayBadgeIcon: Dna,
  },

  chemistry: {
    key: "chemistry",
    subjectName: "Chemistry",
    verbHeadlinePrefix: "Discover",
    accentColor: "#FEF08A",
    accentClass: "text-[#FEF08A]",
    heroBadge: "Enjoy a free trial on an exclusive Chemistry course",
    heroImage: "/illustrations/chemistry-lab-animate.svg",
    heroImageContain: true,
    heroImageAlt: "Online Chemistry Tutoring with Tuitioned",
    welcomeCopy:
      "Welcome to Tuitioned, where we make chemistry an engaging and enriching experience! Embark on a personalized learning journey tailored to your unique needs and goals. Dive into the captivating world of chemistry with us, where we offer custom-tailored guidance and support for every concept and problem.",
    philosophyCopy:
      "We believe that everyone can excel in chemistry with the right guidance and resources. Our tutors are committed to making chemistry accessible, engaging, and enjoyable for all, regardless of their level of proficiency. We provide a learning environment that nurtures curiosity, encourages critical thinking, and fosters a deep appreciation for the beauty and power of chemistry.",
    joinCopy:
      "Transform the way you learn chemistry with Tuitioned! Our online tutors are ready to guide you on your chemistry journey. Join us today and unlock your chemistry potential.",
    featuresIntro:
      "At Tuitioned, we offer a range of features designed to provide an optimal online chemistry learning experience:",
    features: [
      {
        num: "01",
        title: "One-to-One Chemistry Tutoring",
        desc: "Experience the advantage of personalized online tutoring, where our chemistry tutors focus entirely on you. They adapt to your learning pace, ensuring that you fully grasp each chemical concept before moving on to the next.",
        icon: UserCheck,
        bg: "bg-white",
        badge: "bg-[#FEF08A]",
      },
      {
        num: "02",
        title: "Comprehensive Chemistry Curriculum",
        desc: "Gain access to a curriculum that aligns with global educational standards, including those of the US, UK, CBSE, ICSE, Cambridge, Australia, Canada, and Gulf regions. This ensures that you’re always learning what’s relevant and necessary in the world of chemistry.",
        icon: Globe,
        bg: "bg-lav2",
        badge: "bg-lav",
      },
      {
        num: "03",
        title: "Customized Chemistry Learning Plan",
        desc: "Each student receives a learning plan designed to address their individual challenges and inspire a love for the world of molecules and reactions. This plan is flexible and evolves as you progress in your chemistry learning journey.",
        icon: Compass,
        bg: "bg-[#FFF4CC]",
        badge: "bg-gold",
      },
      {
        num: "04",
        title: "Qualified and Experienced Chemistry Tutors",
        desc: "Our tutors are not just academically qualified with advanced degrees; they bring over 100+ hours of chemistry tutoring experience. They blend their enthusiasm for teaching with extensive subject expertise to make learning chemistry an engaging experience.",
        icon: GraduationCap,
        bg: "bg-[#ECFCCB]",
        badge: "bg-[#A3FF66]",
      },
      {
        num: "05",
        title: "Private Online Chemistry Sessions",
        desc: "Enjoy learning in a secure, distraction-free setting, perfect for focused learning. These private sessions allow you to ask questions freely and get immediate feedback from our chemistry tutors.",
        icon: ShieldCheck,
        bg: "bg-white",
        badge: "bg-[#BAE6FD]",
      },
      {
        num: "06",
        title: "Advanced Interactive Chemistry Learning Tools",
        desc: "Utilize tools such as digital whiteboards, screen sharing, and live chat to enhance your grasp of complex chemical concepts. These tools make learning interactive and fun.",
        icon: Laptop,
        bg: "bg-[#FBCFE8]/45",
        badge: "bg-[#FBCFE8]",
      },
      {
        num: "07",
        title: "Comprehensive Progress Tracking",
        desc: "Benefit from regular progress reports that highlight your strengths and areas for improvement in chemistry. Parents can also choose to be involved in this process, fostering a supportive and collaborative educational experience.",
        icon: LineChart,
        bg: "bg-lav2",
        badge: "bg-lav",
      },
      {
        num: "08",
        title: "Inclusive and Nurturing Chemistry Learning Community",
        desc: "Join a community where diversity is celebrated and every student feels a sense of belonging. We believe that learning chemistry is more enjoyable when you’re part of a community that supports and encourages you.",
        icon: Users,
        bg: "bg-[#FFF4CC]",
        badge: "bg-gold",
      },
    ],
    pathwaysIntro:
      "At Tuitioned, we offer a variety of learning pathways to cater to students at different stages of their chemistry journey:",
    pathways: [
      {
        num: "01",
        group: "k12",
        title: "Elementary Chemistry",
        desc: "Begin with the basics, engaging in interactive activities that introduce fundamental concepts of matter and its interactions.",
        icon: Sprout,
        bg: "bg-[#FFF4CC]",
        pill: "bg-gold",
      },
      {
        num: "02",
        group: "k12",
        title: "Middle School Chemistry",
        desc: "Dive into more complex subjects such as atomic structure, chemical reactions, and basic stoichiometry. This pathway lays a solid foundation for future learning.",
        icon: Atom,
        bg: "bg-white",
        pill: "bg-[#BAE6FD]",
      },
      {
        num: "03",
        group: "k12",
        title: "High School Chemistry",
        desc: "Tackle advanced topics including thermodynamics, kinetics, and organic chemistry. This pathway prepares you for exams and further studies.",
        icon: FlaskConical,
        bg: "bg-lav2",
        pill: "bg-lav",
      },
      {
        num: "04",
        group: "exams",
        title: "AP Chemistry",
        desc: "Prepare for AP exams with specialized guidance and resources tailored to these rigorous tests.",
        icon: Award,
        bg: "bg-[#ECFCCB]",
        pill: "bg-[#A3FF66]",
      },
      {
        num: "05",
        group: "advanced",
        title: "College Chemistry",
        desc: "Navigate both introductory and advanced college-level chemistry courses with comprehensive support and expertise from our tutors.",
        icon: GraduationCap,
        bg: "bg-white",
        pill: "bg-[#FBCFE8]",
      },
      {
        num: "06",
        group: "advanced",
        title: "Applied Chemistry",
        desc: "Explore the practical applications of chemistry in real-world scenarios. This includes subjects like Analytical Chemistry, Physical Chemistry, Organic Chemistry, Inorganic Chemistry, and Biochemistry.",
        icon: BookOpen,
        bg: "bg-[#FFF4CC]",
        pill: "bg-gold",
      },
      {
        num: "07",
        group: "advanced",
        title: "Quantum Chemistry",
        desc: "Understand the concepts of quantum mechanics and how they are used to explain the behavior of atoms and molecules.",
        icon: Atom,
        bg: "bg-lav2",
        pill: "bg-lav",
      },
      {
        num: "08",
        group: "exams",
        title: "SAT Chemistry",
        desc: "Get specialized guidance and resources tailored for SAT chemistry preparation from our online tutors.",
        icon: CheckCircle2,
        bg: "bg-[#ECFCCB]",
        pill: "bg-[#A3FF66]",
      },
    ],
    tutorIntro:
      "At Tuitioned, we take pride in our team of highly qualified and experienced tutors. They are the backbone of our platform, providing exceptional chemistry instruction to our students. Our tutors are not just academically qualified with advanced degrees; they bring over 100+ hours of tutoring experience. They blend their enthusiasm for teaching with extensive subject expertise to make learning chemistry an engaging experience.",
    tutorSecondary:
      "Each tutor is carefully selected through a rigorous process that assesses their academic qualifications, teaching experience, and passion for education. This ensures that our students receive the best possible instruction in chemistry. Our tutors come from diverse backgrounds and are committed to helping each student achieve their academic goals and develop a love for learning chemistry.",
    benefitsHeading: "Chemistry Tutoring",
    benefits: [
      {
        num: "01",
        title:
          "Achieve a Profound Understanding and Mastery of Chemistry Concepts",
        desc: "Through personalized attention from your tutor, you can achieve a deep understanding of chemistry concepts. Our tutors ensure that you not only know how to solve problems but also understand the underlying concepts.",
        bg: "bg-white",
        badge: "bg-[#FEF08A]",
      },
      {
        num: "02",
        title: "Build Your Confidence in Chemistry",
        desc: "Our instruction is tailored to your individual learning style, which helps build your confidence in chemistry. As you progress, you’ll find yourself tackling problems with increased confidence and ease.",
        bg: "bg-lav2",
        badge: "bg-lav",
      },
      {
        num: "03",
        title: "Enjoy the Flexibility and Convenience of Learning",
        desc: "With Tuitioned, you can learn chemistry at your own pace and schedule, from any location. This flexibility ensures that you can learn in a stress-free environment, at a time that’s convenient for you.",
        bg: "bg-[#FFF4CC]",
        badge: "bg-gold",
      },
      {
        num: "04",
        title: "Receive Effective, High-Quality Chemistry Instruction",
        desc: "Our tutors are committed to providing effective, high-quality instruction. Despite being more affordable than traditional tutoring, the quality of instruction at Tuitioned is top-notch.",
        bg: "bg-[#ECFCCB]",
        badge: "bg-[#BAE6FD]",
      },
    ],
    startHeading: "Start Your Chemistry Journey with",
    startIntro:
      "Ready to embark on your personalized chemistry learning journey? Here’s how you can get started with Tuitioned:",
    startSteps: [
      {
        step: "01",
        title: "Download the Syllabus",
        desc: "Get a comprehensive overview of our curriculum by downloading the syllabus. This will give you a clear idea of what to expect from our chemistry tutoring platform.",
        icon: FileText,
        bg: "bg-white",
        badge: "bg-[#FEF08A]",
        actionLabel: "Explore Curriculum",
        actionHref: "/us-curriculum",
      },
      {
        step: "02",
        title: "Book a Free Trial",
        desc: "Experience our platform firsthand by booking a free trial. This will give you a chance to interact with our tutors and explore our learning tools.",
        icon: Calendar,
        bg: "bg-lav2",
        badge: "bg-[#A3FF66]",
        actionLabel: "Claim Free Trial",
        actionHref: "https://new.tuition-ed.com/get-a-free-trial",
        external: true,
      },
      {
        step: "03",
        title: "Join Us Now",
        desc: "Ready to dive into the captivating world of chemistry? Join us now and start your learning journey today! Contact us Today at Tuitioned.",
        icon: HeartHandshake,
        bg: "bg-[#FFF4CC]",
        badge: "bg-lav",
        actionLabel: "Contact Us Today",
        actionHref: "/contact-us",
      },
    ],
    commitmentHeadline: "Chemistry Potential",
    commitmentCopy1:
      "At Tuitioned, we believe that everyone can excel in chemistry with the right guidance and resources. Our mission is to make chemistry accessible, engaging, and enjoyable for all, regardless of their level of proficiency. We are committed to providing a learning environment that nurtures curiosity, encourages critical thinking, and fosters a deep appreciation for the beauty and power of chemistry.",
    commitmentCopy2:
      "Whether you’re a beginner looking to understand the basics, a high school student preparing for your AP exams, or a college student navigating advanced chemistry courses, Tuitioned is here to support you every step of the way with our online tutoring.",
    heroScenes: [
      {
        id: "chem-gold",
        gridBg: "#FEF08A",
        pillText: "Free Chemistry Trial Class",
        subText: "Organic, Inorganic, Physical & AP Chemistry",
        cursorText: "100+ Hrs Experienced Tutors",
        cursorBg: "#FF4422",
      },
      {
        id: "chem-lav",
        gridBg: "#d9c9ff",
        pillText: "US · UK · CBSE · ICSE · IB",
        subText: "Stoichiometry, Kinetics & Thermodynamics",
        cursorText: "Digital Whiteboards",
        cursorBg: "#1f4fff",
      },
      {
        id: "chem-lime",
        gridBg: "#A3FF66",
        pillText: "1-on-1 Personalized Path",
        subText: "Lab prep, SAT Chemistry & Quantum Mechanics",
        cursorText: "AP & College Chemistry",
        cursorBg: "#059669",
      },
    ],
    marqueeItems: [
      "DISCOVER CHEMISTRY WITH TUITIONED",
      "ONE-TO-ONE ONLINE CHEMISTRY TUTORING",
      "ELEMENTARY · MIDDLE · HIGH SCHOOL · AP CHEMISTRY",
      "COLLEGE · APPLIED · QUANTUM · SAT CHEMISTRY",
      "US · UK · CBSE · ICSE · CAMBRIDGE · AUSTRALIA · CANADA · GULF",
      "FREE TRIAL ON EXCLUSIVE CHEMISTRY COURSE",
    ],
    pathwayBadgeIcon: FlaskConical,
  },

  physics: {
    key: "physics",
    subjectName: "Physics",
    verbHeadlinePrefix: "Discover",
    accentColor: "#BAE6FD",
    accentClass: "text-[#BAE6FD]",
    heroBadge: "Enjoy a free trial on an exclusive Physics course",
    heroImage: "/illustrations/physics-tutoring.jpg",
    heroImageAlt: "Online Physics Tutoring with Tuitioned",
    welcomeCopy:
      "Welcome to Tuitioned, where we make physics an engaging and enriching experience! Embark on a personalized learning journey tailored to your unique needs and goals. Dive into the captivating world of physics with us, where we offer custom-tailored guidance and support for every concept and problem.",
    philosophyCopy:
      "We believe that everyone can excel in physics with the right guidance and resources. Our tutors are committed to making physics accessible, engaging, and enjoyable for all, regardless of their level of proficiency. We provide a learning environment that nurtures curiosity, encourages critical thinking, and fosters a deep appreciation for the beauty and power of physics.",
    joinCopy:
      "Transform the way you learn physics with Tuitioned! Our online tutors are ready to guide you on your physics journey. Join us today and unlock your physics potential.",
    featuresIntro:
      "At Tuitioned, we offer a range of features designed to provide an optimal online physics learning experience:",
    features: [
      {
        num: "01",
        title: "One-to-One Physics Tutoring",
        desc: "Experience the advantage of personalized online tutoring, where our physics tutors focus entirely on you. They adapt to your learning pace, ensuring that you fully grasp each physical concept before moving on to the next.",
        icon: UserCheck,
        bg: "bg-white",
        badge: "bg-[#BAE6FD]",
      },
      {
        num: "02",
        title: "Comprehensive Physics Curriculum",
        desc: "Gain access to a curriculum that aligns with global educational standards, including those of the US, UK, CBSE, ICSE, Cambridge, Australia, Canada, and Gulf regions. This ensures that you’re always learning what’s relevant and necessary in the world of physics.",
        icon: Globe,
        bg: "bg-lav2",
        badge: "bg-lav",
      },
      {
        num: "03",
        title: "Customized Physics Learning Plan",
        desc: "Each student receives a learning plan designed to address their individual challenges and inspire a love for the world of forces and reactions. This plan is flexible and evolves as you progress in your physics learning journey.",
        icon: Compass,
        bg: "bg-[#FFF4CC]",
        badge: "bg-gold",
      },
      {
        num: "04",
        title: "Qualified and Experienced Physics Tutors",
        desc: "Our tutors are not just academically qualified with advanced degrees; they bring over 100+ hours of physics tutoring experience. They blend their enthusiasm for teaching with extensive subject expertise to make learning physics an engaging experience.",
        icon: GraduationCap,
        bg: "bg-[#ECFCCB]",
        badge: "bg-[#A3FF66]",
      },
      {
        num: "05",
        title: "Private Online Physics Sessions",
        desc: "Enjoy learning in a secure, distraction-free setting, perfect for focused learning. These private sessions allow you to ask questions freely and get immediate feedback from our physics tutors.",
        icon: ShieldCheck,
        bg: "bg-white",
        badge: "bg-[#BAE6FD]",
      },
      {
        num: "06",
        title: "Advanced Interactive Physics Learning Tools",
        desc: "Utilize tools such as digital whiteboards, screen sharing, and live chat to enhance your grasp of complex physical concepts. These tools make learning interactive and fun.",
        icon: Laptop,
        bg: "bg-[#FBCFE8]/45",
        badge: "bg-[#FBCFE8]",
      },
      {
        num: "07",
        title: "Comprehensive Progress Tracking",
        desc: "Benefit from regular progress reports that highlight your strengths and areas for improvement in physics. Parents can also choose to be involved in this process, fostering a supportive and collaborative educational experience.",
        icon: LineChart,
        bg: "bg-lav2",
        badge: "bg-lav",
      },
      {
        num: "08",
        title: "Inclusive and Nurturing Physics Learning Community",
        desc: "Join a community where diversity is celebrated and every student feels a sense of belonging. We believe that learning physics is more enjoyable when you’re part of a community that supports and encourages you.",
        icon: Users,
        bg: "bg-[#FFF4CC]",
        badge: "bg-gold",
      },
    ],
    pathwaysIntro:
      "At Tuitioned, we offer a variety of learning pathways to cater to students at different stages of their physics journey:",
    pathways: [
      {
        num: "01",
        group: "k12",
        title: "Elementary Physics",
        desc: "Begin with the basics, engaging in interactive activities that introduce fundamental concepts of matter and its interactions.",
        icon: Sprout,
        bg: "bg-[#BAE6FD]/45",
        pill: "bg-[#BAE6FD]",
      },
      {
        num: "02",
        group: "k12",
        title: "Middle School Physics",
        desc: "Dive into more complex subjects such as mechanics, electricity, and magnetism. This pathway lays a solid foundation for future learning.",
        icon: Zap,
        bg: "bg-white",
        pill: "bg-gold",
      },
      {
        num: "03",
        group: "k12",
        title: "High School Physics",
        desc: "Tackle advanced topics including thermodynamics, optics, and modern physics. This pathway prepares you for exams and further studies.",
        icon: Atom,
        bg: "bg-lav2",
        pill: "bg-lav",
      },
      {
        num: "04",
        group: "exams",
        title: "AP Physics",
        desc: "Prepare for AP exams with specialized guidance and resources tailored to these rigorous tests.",
        icon: Award,
        bg: "bg-[#FFF4CC]",
        pill: "bg-gold",
      },
      {
        num: "05",
        group: "advanced",
        title: "College Physics",
        desc: "Navigate both introductory and advanced college-level physics courses with comprehensive support and expertise from our tutors.",
        icon: GraduationCap,
        bg: "bg-white",
        pill: "bg-[#FBCFE8]",
      },
      {
        num: "06",
        group: "advanced",
        title: "Applied Physics",
        desc: "Explore the practical applications of physics in real-world scenarios. This includes subjects like Mechanics, Electrodynamics, Quantum Mechanics, Thermodynamics, and Statistical Physics.",
        icon: BookOpen,
        bg: "bg-[#ECFCCB]",
        pill: "bg-[#A3FF66]",
      },
      {
        num: "07",
        group: "advanced",
        title: "Quantum Physics",
        desc: "Understand the concepts of quantum mechanics and how they are used to explain the behavior of particles and systems.",
        icon: Atom,
        bg: "bg-lav2",
        pill: "bg-lav",
      },
      {
        num: "08",
        group: "exams",
        title: "SAT Physics",
        desc: "Get specialized guidance and resources tailored for SAT physics preparation from our online tutors.",
        icon: CheckCircle2,
        bg: "bg-[#FFF4CC]",
        pill: "bg-gold",
      },
    ],
    tutorIntro:
      "At Tuitioned, we take pride in our team of highly qualified and experienced tutors. They are the backbone of our platform, providing exceptional physics instruction to our students. Our tutors are not just academically qualified with advanced degrees; they bring over 100+ hours of tutoring experience. They blend their enthusiasm for teaching with extensive subject expertise to make learning physics an engaging experience.",
    tutorSecondary:
      "Each tutor is carefully selected through a rigorous process that assesses their academic qualifications, teaching experience, and passion for education. This ensures that our students receive the best possible instruction in physics. Our tutors come from diverse backgrounds and are committed to helping each student achieve their academic goals and develop a love for learning physics.",
    benefitsHeading: "Physics Tutoring",
    benefits: [
      {
        num: "01",
        title:
          "Achieve a Profound Understanding and Mastery of Physics Concepts",
        desc: "Through personalized attention from your tutor, you can achieve a deep understanding of physics concepts. Our tutors ensure that you not only know how to solve problems but also understand the underlying concepts.",
        bg: "bg-white",
        badge: "bg-[#BAE6FD]",
      },
      {
        num: "02",
        title: "Build Your Confidence in Physics",
        desc: "Our instruction is tailored to your individual learning style, which helps build your confidence in physics. As you progress, you’ll find yourself tackling problems with increased confidence and ease.",
        bg: "bg-lav2",
        badge: "bg-lav",
      },
      {
        num: "03",
        title: "Enjoy the Flexibility and Convenience of Learning",
        desc: "With Tuitioned, you can learn physics at your own pace and schedule, from any location. This flexibility ensures that you can learn in a stress-free environment, at a time that’s convenient for you.",
        bg: "bg-[#FFF4CC]",
        badge: "bg-gold",
      },
      {
        num: "04",
        title: "Receive Effective, High-Quality Physics Instruction",
        desc: "Our tutors are committed to providing effective, high-quality instruction. Despite being more affordable than traditional tutoring, the quality of instruction at Tuitioned is top-notch.",
        bg: "bg-[#ECFCCB]",
        badge: "bg-[#A3FF66]",
      },
    ],
    startHeading: "Start Your Physics Journey with",
    startIntro:
      "Ready to embark on your personalized physics learning journey? Here’s how you can get started with Tuitioned:",
    startSteps: [
      {
        step: "01",
        title: "Download the Syllabus",
        desc: "Get a comprehensive overview of our curriculum by downloading the syllabus. This will give you a clear idea of what to expect from our physics tutoring platform.",
        icon: FileText,
        bg: "bg-white",
        badge: "bg-[#FEF08A]",
        actionLabel: "Explore Curriculum",
        actionHref: "/us-curriculum",
      },
      {
        step: "02",
        title: "Book a Free Trial",
        desc: "Experience our platform firsthand by booking a free trial. This will give you a chance to interact with our tutors and explore our learning tools.",
        icon: Calendar,
        bg: "bg-lav2",
        badge: "bg-[#A3FF66]",
        actionLabel: "Claim Free Trial",
        actionHref: "https://new.tuition-ed.com/get-a-free-trial",
        external: true,
      },
      {
        step: "03",
        title: "Join Us Now",
        desc: "Ready to dive into the captivating world of physics? Join us now and start your learning journey today! Contact us Today at Tuitioned.",
        icon: HeartHandshake,
        bg: "bg-[#FFF4CC]",
        badge: "bg-lav",
        actionLabel: "Contact Us Today",
        actionHref: "/contact-us",
      },
    ],
    commitmentHeadline: "Physics Potential",
    commitmentCopy1:
      "At Tuitioned, we believe that everyone can excel in physics with the right guidance and resources. Our mission is to make physics accessible, engaging, and enjoyable for all, regardless of their level of proficiency. We are committed to providing a learning environment that nurtures curiosity, encourages critical thinking, and fosters a deep appreciation for the beauty and power of physics.",
    commitmentCopy2:
      "Whether you’re a beginner looking to understand the basics, a high school student preparing for your AP exams, or a college student navigating advanced physics courses, Tuitioned is here to support you every step of the way with our online tutoring.",
    heroScenes: [
      {
        id: "phys-sky",
        gridBg: "#BAE6FD",
        pillText: "Free Physics Trial Class",
        subText: "Mechanics, Optics, Electricity & AP Physics",
        cursorText: "100+ Hrs Experienced Tutors",
        cursorBg: "#FF4422",
      },
      {
        id: "phys-lav",
        gridBg: "#d9c9ff",
        pillText: "US · UK · CBSE · ICSE · IB",
        subText: "Electrodynamics, Thermodynamics & Modern Physics",
        cursorText: "Digital Whiteboards",
        cursorBg: "#1f4fff",
      },
      {
        id: "phys-lime",
        gridBg: "#A3FF66",
        pillText: "1-on-1 Personalized Path",
        subText: "Quantum Physics, SAT Physics & College Prep",
        cursorText: "AP Physics 1, 2 & C",
        cursorBg: "#059669",
      },
    ],
    marqueeItems: [
      "DISCOVER PHYSICS WITH TUITIONED",
      "ONE-TO-ONE ONLINE PHYSICS TUTORING",
      "ELEMENTARY · MIDDLE · HIGH SCHOOL · AP PHYSICS",
      "COLLEGE · APPLIED · QUANTUM · SAT PHYSICS",
      "US · UK · CBSE · ICSE · CAMBRIDGE · AUSTRALIA · CANADA · GULF",
      "FREE TRIAL ON EXCLUSIVE PHYSICS COURSE",
    ],
    pathwayBadgeIcon: Atom,
  },
};

const PATHWAY_TABS = [
  { id: "all", label: "All 8 Pathways" },
  { id: "k12", label: "School Tracks (K-12)" },
  { id: "exams", label: "AP & SAT Prep" },
  { id: "advanced", label: "College & Specialized" },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function ScienceSubjectPageClient({
  subject,
}: {
  subject: ScienceSubjectKey;
}) {
  const config = SUBJECT_CONFIGS[subject];
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activePathwayTab, setActivePathwayTab] = useState<string>("all");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % config.heroScenes.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [config.heroScenes.length]);

  const scene = config.heroScenes[sceneIdx];
  const visiblePathways =
    activePathwayTab === "all"
      ? config.pathways
      : config.pathways.filter((p) => p.group === activePathwayTab);
  const CommitmentIcon = config.pathwayBadgeIcon;

  return (
    <div className="min-h-screen bg-cream font-sans text-ink">
      <Navbar />

      {/* Dark Hero Section */}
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
            <Link href="/k-12-tutoring" className="underline hover:text-white">
              School Time Courses
            </Link>
            <span>»</span>
            <span className={config.accentClass}>{config.subjectName}</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>{config.heroBadge}</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[50px]">
                {config.verbHeadlinePrefix}{" "}
                <span
                  className={`font-serif italic font-normal ${config.accentClass}`}
                >
                  {config.subjectName}
                </span>{" "}
                with Tuitioned: Your Premier Online Tutoring Platform
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                {config.welcomeCopy}
              </p>

              {/* Philosophy Callout Box */}
              <div className="mt-5 rounded-2xl border-2 border-[#2a332e] bg-[#161e1a] p-4.5">
                <div
                  className={`mb-1 text-xs font-extrabold uppercase tracking-wider ${config.accentClass}`}
                >
                  Our Philosophy at Tuitioned
                </div>
                <p className="text-sm leading-relaxed text-[#dce3de]">
                  {config.philosophyCopy}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnCoral}
                >
                  <span>Claim Your Free Trial</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a href="#pathways" className={btnLav}>
                  Explore 8 Learning Pathways
                </a>
              </div>
            </div>

            {/* Right Interactive Showcase Card */}
            <div className="relative lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={scene.id}
                  initial={{ opacity: 0.4, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.35 }}
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-[28px] border-2 border-line opacity-90"
                  style={{ backgroundColor: scene.gridBg }}
                />
              </AnimatePresence>

              <motion.div
                animate={{ x: [0, 8, -4, 0], y: [0, -6, 4, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                aria-hidden="true"
                className="pointer-events-none absolute -top-5 -right-2 z-20 hidden items-center gap-1.5 rounded-full border-2 border-line px-3 py-1 text-xs font-bold text-white shadow-[3px_3px_0_#16130f] sm:flex"
                style={{ backgroundColor: scene.cursorBg }}
              >
                <MousePointer2 className="h-3.5 w-3.5 fill-white text-white" />
                <span>{scene.cursorText}</span>
              </motion.div>

              <div className="relative z-10 overflow-hidden rounded-[22px] border-2 border-line bg-cream text-ink shadow-[7px_7px_0_#16130f]">
                <div
                  className={`relative aspect-[4/3] w-full overflow-hidden border-b-2 border-line ${
                    config.heroImageContain ? "bg-white p-4" : "bg-cream"
                  }`}
                >
                  <img
                    src={config.heroImage}
                    alt={config.heroImageAlt}
                    className={`block h-full w-full ${
                      config.heroImageContain ? "object-contain" : "object-cover"
                    }`}
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Join the Tuitioned Family
                  </div>
                  <h2 className="mb-3 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <p className="text-xs leading-relaxed text-muted">
                    {config.joinCopy}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Dark Marquee Ribbon */}
      <div className="ribbon" aria-hidden="true">
        <div>
          {[...config.marqueeItems, ...config.marqueeItems].map((item, idx) => (
            <span key={`${item}-${idx}`}>{item}</span>
          ))}
        </div>
      </div>

      {/* Key Features */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[780px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Learn {config.subjectName} with Tuitioned
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
              Key Features of Tuitioned&apos;s{" "}
              <span className="font-serif italic font-normal text-blue">
                Online {config.subjectName} Tutoring
              </span>
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
              {config.featuresIntro}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {config.features.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.num}
                  className={`flex items-start gap-4 rounded-[18px] border-2 border-line ${feat.bg} p-5 shadow-[5px_5px_0_#16130f]`}
                >
                  <div className="flex flex-col items-center gap-2">
                    <div
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-line ${feat.badge} shadow-[2px_2px_0_#16130f]`}
                    >
                      <Icon className="h-5 w-5 text-ink" />
                    </div>
                    <span className="text-[11px] font-extrabold text-muted">
                      #{feat.num}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold tracking-tight text-ink">
                      {feat.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Learning Pathways (8 Interactive Pathways) */}
      <section
        id="pathways"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[660px]">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Every Stage Covered
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                {config.subjectName}{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Learning Pathways
                </span>
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
                {config.pathwaysIntro}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {PATHWAY_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActivePathwayTab(tab.id)}
                  className={`cursor-pointer rounded-full border-2 border-line px-3.5 py-1.5 text-xs font-extrabold transition ${
                    activePathwayTab === tab.id
                      ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                      : "bg-white text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visiblePathways.map((pathway) => {
              const Icon = pathway.icon;
              return (
                <div
                  key={pathway.num}
                  className={`flex flex-col justify-between rounded-[18px] border-2 border-line ${pathway.bg} p-5 shadow-[5px_5px_0_#16130f] transition hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#16130f]`}
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span
                        className={`rounded-full border border-line ${pathway.pill} px-2.5 py-0.5 text-[11px] font-extrabold text-ink`}
                      >
                        Pathway {pathway.num}
                      </span>
                      <Icon className="h-5 w-5 text-ink" />
                    </div>
                    <h3 className="text-lg font-extrabold tracking-tight text-ink">
                      {pathway.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {pathway.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Start Your Learning Journey Today Banner */}
          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[20px] border-2 border-line bg-[#FEF08A] p-6 shadow-[6px_6px_0_#16130f] sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="text-2xl font-extrabold tracking-tight text-ink">
                Start Your Learning Journey Today!
              </h3>
              <p className="mt-1.5 max-w-[640px] text-sm leading-relaxed text-ink">
                Ready to embark on your personalized{" "}
                {config.subjectName.toLowerCase()} learning journey? Choose your
                learning pathway and start exploring the captivating world of{" "}
                {config.subjectName.toLowerCase()} with Tuitioned today!
              </p>
            </div>
            <a
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
              className={btnCoral}
            >
              <span>Claim Your Free Trial</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* Tutor Profiles + Benefits */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          {/* Tutor Profiles Card */}
          <div className="mb-14 rounded-[22px] border-2 border-line bg-lav2 p-6 shadow-[7px_7px_0_#16130f] sm:p-8">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-line bg-white px-3 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                  <GraduationCap className="h-3.5 w-3.5 text-blue" />
                  100+ Hours Experience · Advanced STEM Degrees
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink">
                  Tutor{" "}
                  <span className="font-serif italic font-normal text-blue">
                    Profiles
                  </span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink">
                  {config.tutorIntro}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {config.tutorSecondary}
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-4">
                <div className="rounded-xl border-2 border-line bg-white p-4 shadow-[3px_3px_0_#16130f]">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-muted">
                    Tutor Vetting Standard
                  </div>
                  <div className="mt-1 text-lg font-extrabold text-ink">
                    Rigorous 4-Stage Selection
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    Subject depth, pedagogical clarity, and genuine mentoring.
                  </p>
                </div>
                <Link href="/contact-us" className={btnCoral}>
                  <span>Get Tutor Profile Details</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>

          {/* Benefits */}
          <div className="mb-8 max-w-[720px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Real Student Outcomes
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Benefits of Choosing Tuitioned for{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                {config.benefitsHeading}
              </span>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {config.benefits.map((benefit) => (
              <div
                key={benefit.num}
                className={`rounded-[18px] border-2 border-line ${benefit.bg} p-6 shadow-[5px_5px_0_#16130f]`}
              >
                <span
                  className={`inline-block rounded-full border border-line ${benefit.badge} px-2.5 py-0.5 text-xs font-extrabold text-ink`}
                >
                  Benefit {benefit.num}
                </span>
                <h3 className="mt-3 text-xl font-extrabold leading-snug text-ink">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Start Your Journey (3 Steps) */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[720px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Quick Onboarding
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              {config.startHeading}{" "}
              <span className="font-serif italic font-normal text-blue">
                Tuitioned
              </span>
            </h2>
            <p className="mt-2 text-[15px] text-muted">{config.startIntro}</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {config.startSteps.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className={`flex flex-col justify-between rounded-[20px] border-2 border-line ${item.bg} p-6 shadow-[5px_5px_0_#16130f]`}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span
                        className={`rounded-full border border-line ${item.badge} px-3 py-0.5 text-xs font-extrabold text-ink`}
                      >
                        Step {item.step}
                      </span>
                      <Icon className="h-5 w-5 text-ink" />
                    </div>
                    <h3 className="text-xl font-extrabold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-5 pt-2">
                    {item.external ? (
                      <a
                        href={item.actionHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-blue underline underline-offset-2"
                      >
                        <span>{item.actionLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <Link
                        href={item.actionHref}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-blue underline underline-offset-2"
                      >
                        <span>{item.actionLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Commitment Closing Band */}
      <section className="bg-graph-paper-blue py-16">
        <div className="mx-auto w-full max-w-[880px] px-5">
          <div className="overflow-hidden rounded-[22px] border-2 border-line bg-white p-8 shadow-[8px_8px_0_#16130f] sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink">
              <CommitmentIcon className="h-3.5 w-3.5 text-ink" />
              Our Commitment
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Unlock Your{" "}
              <span className="font-serif italic font-normal text-blue">
                {config.commitmentHeadline}
              </span>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              {config.commitmentCopy1}
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              {config.commitmentCopy2}
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <a
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
                className={btnCoral}
              >
                <span>Claim Your Free Trial</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <Link href="/contact-us" className={btnLav}>
                Contact Us Today
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Footer */}
      <footer className="border-t-2 border-line bg-[#111111] pb-10 text-sm text-[#aeb8b1]">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h4 className="mb-3 font-bold text-white">Tuitioned</h4>
              <p className="leading-relaxed">
                Personalized 1-on-1 online {config.subjectName} and K-12 STEM
                tutoring across US, UK, CBSE, ICSE, Cambridge, Australian,
                Canadian, and Gulf curricula.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Science &amp; STEM</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/k-12-tutoring/science/biology"
                    className="underline hover:text-white"
                  >
                    Online Biology Tutors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/k-12-tutoring/science/chemistry"
                    className="underline hover:text-white"
                  >
                    Online Chemistry Tutors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/k-12-tutoring/science/physics"
                    className="underline hover:text-white"
                  >
                    Online Physics Tutors
                  </Link>
                </li>
                <li>
                  <Link href="/science" className="underline hover:text-white">
                    Online Science Program
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Programs</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/k-12-tutoring"
                    className="underline hover:text-white"
                  >
                    K-12 Tutoring Overview
                  </Link>
                </li>
                <li>
                  <Link href="/math" className="underline hover:text-white">
                    Online Math Tutors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/us-curriculum"
                    className="underline hover:text-white"
                  >
                    US Curriculum Guide
                  </Link>
                </li>
                <li>
                  <Link
                    href="/igcse-tutors"
                    className="underline hover:text-white"
                  >
                    IGCSE Science Tutors
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Support &amp; Legal</h4>
              <ul className="space-y-2 text-xs">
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
                  <a
                    href="https://new.tuition-ed.com/get-a-free-trial"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-white"
                  >
                    Book Free Demo
                  </a>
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
