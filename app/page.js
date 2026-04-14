"use client";

import Hero from "@/components/Hero";
import UnsafeAI from "@/components/UnsafeAI";
import Services from "@/components/Services";
import GlassBox from "@/components/GlassBox";
import Industries from "@/components/Industries";
import Discovery from "@/components/Discovery";
import CTAContact from "@/components/CTAContact";
import Ecosystem from "@/components/Ecosystem";
import Footer from "@/components/Footer";
import SafetyGuarantee from "@/components/SafetyGuarantee";
import Newsletter from "@/components/Newsletter";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-white">
      <Hero />
      <UnsafeAI />
      <GlassBox />
      <Services />
      <CTAContact />
      <Ecosystem />
      <Industries />
      <Discovery />
      <SafetyGuarantee />
      <Newsletter />
    </main>
  );
}
