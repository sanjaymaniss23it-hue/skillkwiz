import Image from "next/image";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-8 md:py-10 bg-white relative overflow-visible">
      {/* Subtle light-toned background accent from public/images/homepage/ */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none overflow-hidden">
        <Image
          src="/images/homepage/4.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          aria-hidden="true"
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 overflow-visible">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 lg:gap-8 overflow-visible">
          {/* Left side stacked image pair - both clearly visible */}
          <div className="relative w-full md:w-1/3 flex items-center justify-center gap-3 py-4 overflow-visible">
            <div className="relative w-[48%] max-w-[180px] aspect-[3/4] -translate-y-2 transform -rotate-3 hover:rotate-0 hover:scale-105 hover:z-20 transition-all duration-300 ease-out z-10">
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional working at night"
                width={350}
                height={500}
                className="rounded-lg object-contain w-full h-full drop-shadow-md"
              />
            </div>
            <div className="relative w-[48%] max-w-[180px] aspect-[3/4] translate-y-2 -ml-4 transform rotate-2 hover:rotate-0 hover:scale-105 hover:z-20 transition-all duration-300 ease-out z-0">
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional in tech environment"
                width={350}
                height={500}
                className="rounded-lg object-contain w-full h-full drop-shadow-md"
              />
            </div>
          </div>

          {/* Center content */}
          <div className="w-full md:w-1/3 text-center z-20">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] mb-3">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
            <div className="mt-4">
              <a
                href="/sample-report.pdf"
                download="SkillKwiz-Sample-Report.pdf"
                className="text-sm font-medium text-[#00418d] hover:text-[#2a8bea] underline underline-offset-4 transition-colors"
              >
                Preview Sample Verified Report
              </a>
            </div>
          </div>

          {/* Right side stacked image pair - both clearly visible */}
          <div className="relative w-full md:w-1/3 flex items-center justify-center gap-3 py-4 overflow-visible">
            <div className="relative w-[48%] max-w-[180px] aspect-[3/4] translate-y-2 transform -rotate-2 hover:rotate-0 hover:scale-105 hover:z-20 transition-all duration-300 ease-out z-0">
              <Image
                src="/images/homepage/skills_3.png"
                alt="Professional at workstation"
                width={350}
                height={500}
                className="rounded-lg object-contain w-full h-full drop-shadow-md"
              />
            </div>
            <div className="relative w-[48%] max-w-[180px] aspect-[3/4] -translate-y-2 -ml-4 transform rotate-3 hover:rotate-0 hover:scale-105 hover:z-20 transition-all duration-300 ease-out z-10">
              <Image
                src="/images/homepage/skills_4.png"
                alt="Business professional looking at digital interface"
                width={350}
                height={500}
                className="rounded-lg object-contain w-full h-full drop-shadow-md"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
