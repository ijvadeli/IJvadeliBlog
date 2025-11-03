import Image from "next/image";
import { HeroHeader } from "@/components/header"
import HeroSection from "@/components/hero-section";

export default function Home() {
  return (
    <>
      <HeroHeader />
      <HeroSection />
    </>
  );
}
