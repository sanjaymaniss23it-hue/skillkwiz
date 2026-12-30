import Link from "next/link";

const valueProps = [
  {
    title: "Skill Library",
    gif: "/images/homepage/books.gif",
    alt: "Animated skill library icon",
    description:
      "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    cardClass:
      "md:-rotate-3 md:hover:rotate-0 md:hover:-translate-y-2 z-10",
  },
  {
    title: "Secure Testing",
    gif: "/images/homepage/guard.gif",
    alt: "Animated secure testing shield icon",
    description:
      "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition, security numbers, which are then periodically validated throughout the test.",
    cardClass: "md:-translate-y-1 md:hover:-translate-y-3 z-20 ring-2 ring-[#48caed]/40",
  },
  {
    title: "Flexible Pricing",
    gif: "/images/homepage/dollar.gif",
    alt: "Animated flexible pricing icon",
    description:
      "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
    cardClass: "md:rotate-3 md:hover:rotate-0 md:hover:-translate-y-2 z-10",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="pt-14 md:pt-16 pb-10 md:pb-12 text-white relative overflow-hidden bg-[#00285a]">
      {/* Continuous layered blue background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          className="w-full h-full object-cover opacity-85"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[#00285a]/50" aria-hidden="true" />
        {/* Animated globe cleanly centered without clipping */}
        <div className="absolute inset-0 flex justify-center items-center opacity-35">
          <img
            src="/images/homepage/home_globe.gif"
            alt=""
            className="w-72 sm:w-96 md:w-[480px] h-auto object-contain"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-3">
          Why Choose{" "}
          <span className="text-white">
            Skill<span className="text-[#f73e5d]">Kwiz</span>
          </span>{" "}
          ?
        </h2>
        <p className="text-center max-w-2xl mx-auto mb-10 text-sm text-white/90 leading-relaxed">
          Discover our unique value propositions designed to enhance your
          recruitment strategy.
          <br className="hidden sm:inline" /> Experience the difference
          SkillKwiz can make in your organization.
        </p>

        {/* Responsive card grid — generous spacing so cards never overlap */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10 pt-3 items-stretch max-w-6xl mx-auto overflow-visible">
          {valueProps.map((item) => (
            <div
              key={item.title}
              className={`bg-white rounded-xl p-6 text-black shadow-xl transition-all duration-300 flex flex-col items-center text-center ${item.cardClass}`}
            >
              <div className="w-20 h-20 mb-4 rounded-full bg-[#e8f3ff] border border-[#c3dfff] flex items-center justify-center p-2.5 shrink-0">
                <img
                  src={item.gif}
                  alt={item.alt}
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="text-[#00418d] text-xl font-bold mb-2.5">
                {item.title}
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 md:mt-10 relative z-20">
          <h3 className="text-xl sm:text-2xl font-bold mb-2">
            Join the Talent Revolution
          </h3>
          <p className="max-w-2xl mx-auto mb-5 text-sm text-white/90">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-2.5 rounded-md font-semibold hover:bg-[#f6c648] transition-colors shadow-md"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
