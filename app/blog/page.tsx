"use client";

import Image from "next/image";
import { useState } from "react";

const blogPosts = [
  {
    img: "/images/blogpage/1.png",
    title: "The Importance of Upskilling in Today's Job Market",
    subtitle: "Why Upskilling Matters in 2025",
  },
  {
    img: "/images/blogpage/2.png",
    title: "How Gamified Learning Enhances Skill Retention",
    subtitle: "The Psychology Behind Gamification",
  },
  {
    img: "/images/blogpage/3.png",
    title: "Soft Skills vs. Hard Skills: What Matters More?",
    subtitle: "The Difference Between Soft and Hard Skills",
  },
];

const knowledgeArticles = [
  {
    img: "/images/blogpage/6.png",
    alt: "Online learning",
    title: "The Future of Online Learning",
  },
  {
    img: "/images/blogpage/7.png",
    alt: "Career skills",
    title: "5 Essential Skills to Boost Your Career in 2025",
  },
  {
    img: "/images/blogpage/8.png",
    alt: "Gamification",
    title: "How Gamification Enhances Learning & Engagement",
  },
  {
    img: "/images/blogpage/1.png",
    alt: "Career boost",
    title: "5 Essential Skills to Boost Your Career in 2025",
  },
  {
    img: "/images/blogpage/4.png",
    alt: "Microlearning",
    title: "The Power of Microlearning",
  },
  {
    img: "/images/blogpage/2.png",
    alt: "Learning revolution",
    title: "Revolutionizing the Way We Learn",
  },
];

export default function BlogPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const indicatorClasses = (index: number) =>
    `h-1.5 rounded-full transition-all duration-300 ${
      hoveredIndex === index ? "w-48 bg-[#00418d]" : "w-20 bg-[#c3dfff]"
    }`;

  return (
    <section className="w-full bg-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-center text-[#00418d] mb-3">
            Mastering Knowledge &amp; Growth
          </h1>
          <p className="text-center max-w-3xl mx-auto mb-5 text-gray-700">
            In a world of constant change, continuous learning is the key to
            success...
          </p>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mb-6">
            {blogPosts.map((_, index) => (
              <div key={index} className={indicatorClasses(index)} />
            ))}
          </div>

          {/* Featured Blog Posts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.map((post, index) => (
              <div
                key={index}
                className="flex flex-col group"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="relative mb-3 overflow-hidden rounded-lg">
                  <Image
                    src={post.img}
                    alt={post.title}
                    width={380}
                    height={240}
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h2 className="text-lg font-bold mb-1">{post.title}</h2>
                <a
                  href="/sample-report.pdf"
                  download="SkillKwiz-Sample-Report.pdf"
                  className="text-sm text-[#00418d] hover:text-[#2a8bea] font-medium underline underline-offset-2"
                >
                  {post.subtitle}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Secondary Blog Posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="flex flex-col">
            <div className="relative h-56 mb-3 overflow-hidden rounded-lg">
              <Image
                src="/images/blogpage/4.png"
                alt="Tech skills"
                width={580}
                height={240}
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-xl font-bold mb-1">
              Top 10 Tech Skills That Can Land You a High-Paying Job
            </h2>
            <a
              href="/sample-report.pdf"
              download="SkillKwiz-Sample-Report.pdf"
              className="text-sm text-[#00418d] hover:text-[#2a8bea] underline underline-offset-2"
            >
              Why Tech Skills Are Essential in 2025
            </a>
          </div>

          <div className="flex flex-col">
            <div className="relative h-56 mb-3 overflow-hidden rounded-lg">
              <Image
                src="/images/blogpage/5.png"
                alt="Learning motivation"
                width={580}
                height={240}
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-xl font-bold mb-1">
              How to Stay Motivated While Learning New Skills
            </h2>
            <a
              href="/sample-report.pdf"
              download="SkillKwiz-Sample-Report.pdf"
              className="text-sm text-[#00418d] hover:text-[#2a8bea] underline underline-offset-2"
            >
              Why Motivation Is Key to Skill Development
            </a>
          </div>
        </div>

        {/* Knowledge Articles */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] mb-3">
            Mastering Knowledge &amp; Growth
          </h2>
          <p className="max-w-4xl mb-6 text-gray-700">
            Knowledge is the foundation of growth. Embrace new ideas, sharpen
            your skills, and stay inspired with insights that empower you to
            achieve more in both your personal and professional journey.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {knowledgeArticles.map((article, idx) => (
              <div key={idx} className="flex gap-4 items-center">
                <div className="w-24 h-24 flex-shrink-0 overflow-hidden rounded-md">
                  <Image
                    src={article.img}
                    alt={article.alt}
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <a
                    href="/sample-report.pdf"
                    download="SkillKwiz-Sample-Report.pdf"
                    className="text-xs sm:text-sm text-[#00418d] hover:text-[#2a8bea] underline underline-offset-2 block mb-0.5"
                  >
                    Trends to Watch in 2025
                  </a>
                  <h3 className="text-base sm:text-lg font-bold">
                    {article.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
