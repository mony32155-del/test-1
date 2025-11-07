import About from "../components/About";
import HeroSection from "../components/HeroSection";

export default function Home() {
  return (
    <div className="bg-white dark:bg-black sm:items-start">
      <div className="">
        <HeroSection
          title="Welcome Platform"
          subtitle="Innovation Meets Simplicity"
          description="Discover a seamless experience designed to empower your workflow and elevate your creativity."
          ctaText="Get Not Started"
          imageUrl="/1r.png" // make sure this image exists in your public folder
          imageAlt="Hero banner showing creative workspace"
        />
      </div>
      <div className="">
        <About
          title="Welcome to About Section"
          subtitle="Innovation Meets Simplicity"
          description="Discover a seamless experience designed to empower your workflow and elevate your creativity."
          ctaText="Learn About Me"
          imageUrl="/1.png" // make sure this image exists in your public folder
          imageAlt="Hero banner showing creative workspace"
        />
      </div>
    </div>
  );
}
