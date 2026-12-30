import Image from "next/image";
import Link from "next/link";
import VideoPlayer from "@/components/video-player";

const pillars = [
  {
    title: "OUR VISION",
    gif: "/images/aboutpage/eye.gif",
    alt: "Vision animation",
    text: "We envision a future where skill assessments empower companies to grow confidently by hiring and developing talent based on data, not guesswork.",
  },
  {
    title: "OUR MISSION",
    gif: "/images/aboutpage/mission.gif",
    alt: "Mission animation",
    text: "We envision a future where skill assessments empower companies to grow confidently by hiring and developing talent based on data, not guesswork.",
  },
  {
    title: "OUR PURPOSE",
    gif: "/images/aboutpage/purpose.gif",
    alt: "Purpose animation",
    text: "We envision a future where skill assessments empower companies to grow confidently by hiring and developing talent based on data, not guesswork.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative w-full bg-[#00418d] text-white overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/homepage/why_choose_banner_2.png"
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div
          className="absolute inset-0 bg-[#00285a]/65 z-0 pointer-events-none"
          aria-hidden="true"
        />

        <div className="absolute right-4 top-1/2 -translate-y-1/2 w-64 md:w-80 opacity-25 pointer-events-none z-0">
          <img
            src="/images/homepage/home_globe.gif"
            alt=""
            className="w-full h-auto object-contain"
            aria-hidden="true"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-12 relative z-10 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            ELEVATE YOUR BUSINESS
          </h1>
          <p className="max-w-3xl mx-auto text-sm sm:text-base text-white/95 mb-6 leading-relaxed">
            Skill Assessments Done With The Utmost Knowledge, Integrity, Trust,
            Respect And Security. Our Objective Is To Provide You With Accurate
            Insights Into The Skill Levels Of Your Current And Prospective
            Workforce.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4">
            <Link
              href="/services?mode=signup"
              className="bg-[#f73e5d] text-white px-8 py-2.5 rounded-md font-medium hover:opacity-95 transition-opacity shadow-md"
            >
              Sign Up
            </Link>
            <a
              href="/sample-report.pdf"
              download="SkillKwiz-Sample-Report.pdf"
              className="text-sm font-medium text-[#c3dfff] hover:text-white underline underline-offset-4 transition-colors"
            >
              Download Sample Report
            </a>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Purpose Animated GIF Cards */}
      <section className="w-full bg-white pt-6 pb-3 md:pt-8 md:pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group bg-white hover:bg-[#00418d] transition-all duration-300 p-6 rounded-xl shadow-md border border-gray-100 flex flex-col items-center text-center min-h-[250px]"
            >
              <div className="w-24 h-24 rounded-full bg-[#e8f3ff] flex items-center justify-center p-2 mb-3 shrink-0 overflow-hidden">
                <img
                  src={pillar.gif}
                  alt={pillar.alt}
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="text-[#00418d] font-bold text-lg group-hover:text-white transition-colors duration-300 mb-2">
                {pillar.title}
              </h3>
              <p className="text-sm text-gray-600 group-hover:text-white/95 transition-colors duration-300 leading-relaxed">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="w-full bg-white pt-2 pb-4 md:pt-3 md:pb-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center">
            <div className="md:col-span-7">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#00418d] mb-3">
                Who We Are ?
              </h2>
              <p className="text-[#272727] mb-3 leading-relaxed">
                We are your partner in skill assessment. Our expertise lies in
                assessing skill levels in people and quantifying them...
              </p>
              <p className="text-sm text-[#272727] italic mb-2">
                &ldquo;SkillKwiz has a single purpose and that is to create
                stakeholder value...&rdquo;
              </p>
              <p className="text-sm font-medium text-[#272727]">
                -Venugopal B A
                <br />
                CEO, SkillKwiz
              </p>
            </div>

            <div className="md:col-span-5 flex justify-center md:justify-start items-center gap-3">
              <div className="animate-float-delay-2">
                <Image
                  src="/images/aboutpage/about_who_we_are-0.png"
                  alt="Team collaboration"
                  height={220}
                  width={120}
                  className="rounded-lg w-24 sm:w-28 md:w-32 h-auto object-contain"
                />
              </div>
              <div className="animate-float-delay-1">
                <Image
                  src="/images/aboutpage/about_who_we_are-1.png"
                  alt="Team collaboration"
                  height={260}
                  width={130}
                  className="rounded-lg w-24 sm:w-28 md:w-32 h-auto object-contain"
                />
              </div>
              <div className="animate-float">
                <Image
                  src="/images/aboutpage/about_who_we_are-2.png"
                  alt="Team collaboration"
                  height={220}
                  width={120}
                  className="rounded-lg w-24 sm:w-28 md:w-32 h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="w-full bg-gray-50/70 py-6 md:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-center md:items-start">
            <div className="w-full max-w-[260px] md:w-1/3 shrink-0">
              <div className="rounded-lg overflow-hidden shadow-md">
                <div className="bg-[#f73e5d] p-3 pb-0">
                  <Image
                    src="/images/aboutpage/Venugopal.png"
                    alt="Venugopal B A - CEO, SkillKwiz"
                    width={300}
                    height={300}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="bg-[#f73e5d] text-white text-center py-2.5 font-bold text-lg">
                  CEO
                </div>
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <p className="text-[#272727] mb-4 leading-relaxed">
                Venugopal B A, a veteran leader in the IT industry with
                experience spanning 24 years in senior leadership roles, has
                chosen to take on the mantle of leading SkillKwiz. His
                understanding of one of the key challenges faced by the services
                sector gave birth to the vision that is SkillKwiz today.
              </p>
              <p className="text-[#272727] leading-relaxed">
                With a rich background in the technology industry, he aims to
                establish SkillKwiz as an AI first and foremost company. He is
                poised to take SkillKwiz to its next level of growth by turning
                it into a company that is shaped entirely by the market it
                serves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section with Actual Thumbnail & Working Playback Controls */}
      <section className="w-full bg-white py-6 md:py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <VideoPlayer
            src="/images/aboutpage/about_video.mp4"
            poster="/images/aboutpage/about_video.png"
            title="Play SkillKwiz About Us video"
          />
        </div>
      </section>
    </div>
  );
}
