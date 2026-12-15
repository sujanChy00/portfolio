import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import { AboutSection } from "#/components/AboutSection";
import { ContactSection } from "#/components/ContactSection";
import { CursorGlow } from "#/components/CursorGlow";
import { ExperienceSection } from "#/components/ExperienceSection";
import { Footer } from "#/components/Footer";
import { HeroSection } from "#/components/HeroSection";
import { JourneySection } from "#/components/JourneySection";
import { Navbar } from "#/components/Navbar";
import { ProjectsSection } from "#/components/ProjectsSection";
import { ProtocolMarquee } from "#/components/ProtocolMarquee";
import { ScrollField3D } from "#/components/ScrollField3D";
import { ScrollProgressBar } from "#/components/ScrollProgressBar";
import { SkillsSection } from "#/components/SkillsSection";

export const Route = createFileRoute("/")({ component: Home });

/**
 * Portfolio landing page assembling all 8 required sections in order,
 * backed by an ambient Three.js 3D scroll field, interactive 3D hero core,
 * 3D stack sculpture, and Motion scroll choreography.
 */
function Home() {
	return (
		<MotionConfig reducedMotion="user">
			<div className="relative min-h-screen">
				<div aria-hidden="true" className="noise-overlay" />
				<ScrollField3D />
				<ScrollProgressBar />
				<CursorGlow />
				<Navbar />
				<main id="main-content">
					<HeroSection />
					<ProtocolMarquee />
					<AboutSection />
					<ExperienceSection />
					<SkillsSection />
					<ProjectsSection />
					<JourneySection />
					<ContactSection />
				</main>
				<Footer />
			</div>
		</MotionConfig>
	);
}
