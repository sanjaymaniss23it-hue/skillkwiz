import Link from "next/link";
import Banner from "@/components/banner";
import VideoPlayer from "@/components/video-player";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import TestimonialsSection from "@/components/testimonials-section";
import LoginSection from "@/components/login-section";

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* 4-Slide Banner Carousel directly below sticky header (zero overlap) */}
      <Banner />

      {/* Compact Video Highlight Section */}
      <section className="py-8 md:py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-5">
              <h1 className="text-3xl sm:text-4xl font-bold text-[#00418d] mb-3 leading-tight">
                Assessments in Secure Centers
              </h1>
              <p className="text-gray-700 text-sm sm:text-base mb-5 leading-relaxed">
                SkillKwiz ensures professionals are evaluated accurately in
                their chosen fields. Our secure testing centers provide
                authenticated skill assessments, giving you instant access to
                verified reports—eliminating the need for lengthy technical
                interviews.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center bg-[#f73e5d] text-white px-7 py-2.5 rounded-full font-medium hover:bg-opacity-90 transition-all shadow-sm"
                >
                  Get Started
                </Link>
                <a
                  href="/sample-report.pdf"
                  download="SkillKwiz-Sample-Report.pdf"
                  className="text-sm font-medium text-[#00418d] hover:text-[#2a8bea] underline underline-offset-4 transition-colors"
                >
                  Sample Report (PDF)
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <VideoPlayer
                src="/images/homepage/banner_video.mp4"
                poster="/images/homepage/1.png"
                title="Play SkillKwiz overview video"
                overlayOpacity
              />
            </div>
          </div>
        </div>
      </section>

      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}
