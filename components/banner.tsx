import LetterCarousel from "@/components/letter-carousel";

export default function Banner() {
  return (
    <section className="relative w-full bg-white overflow-x-clip">
      <LetterCarousel />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2 flex flex-wrap items-center justify-between gap-3">
        <div className="bg-[#f6c648] text-[#00418d] py-2.5 px-5 sm:px-6 inline-block transform -skew-x-6 rounded-sm shadow-sm">
          <div className="transform skew-x-6">
            <p className="text-base sm:text-lg font-bold">
              SkillKwiz – Verified Skills, Simplified Hiring
            </p>
          </div>
        </div>
        <a
          href="/sample-report.pdf"
          download="SkillKwiz-Sample-Report.pdf"
          className="text-sm font-medium text-[#00418d] hover:text-[#2a8bea] underline underline-offset-4 transition-colors"
        >
          Download Sample Assessment Report
        </a>
      </div>
    </section>
  );
}
