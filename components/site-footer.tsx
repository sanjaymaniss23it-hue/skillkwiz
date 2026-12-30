import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#003b8e] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {/* About Us Column */}
          <div>
            <h3 className="text-lg font-semibold mb-3">About Us</h3>
            <p className="text-sm text-blue-50 mb-3 leading-relaxed">
              SkillKwiz is at the forefront of transforming recruitment with
              innovative assessment solutions and best-in-class support.
            </p>
            <div className="text-sm">
              <a
                href="/sample-report.pdf"
                download="SkillKwiz-Sample-Report.pdf"
                className="text-[#c3dfff] hover:text-white hover:underline"
              >
                Contact
              </a>
              <span className="mx-2">|</span>
              <a
                href="/sample-report.pdf"
                download="SkillKwiz-Sample-Report.pdf"
                className="text-[#c3dfff] hover:text-white hover:underline"
              >
                Sales
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-1.5 text-sm">
              <li>
                <Link href="/" className="hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:underline">
                  Services
                </Link>
              </li>
              <li>
                <a
                  href="/sample-report.pdf"
                  download="SkillKwiz-Sample-Report.pdf"
                  className="text-[#c3dfff] hover:text-white hover:underline"
                >
                  Resources
                </a>
              </li>
              <li>
                <a
                  href="/sample-report.pdf"
                  download="SkillKwiz-Sample-Report.pdf"
                  className="text-[#c3dfff] hover:text-white hover:underline"
                >
                  Investors
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info Column */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Contact Info</h3>
            <div className="space-y-1.5 text-sm text-blue-50">
              <p>
                <span className="block">Address: 5th Block,</span>
                <span className="block">Jayanagar, Bangalore 560041</span>
              </p>
              <p>
                Email:{" "}
                <a href="mailto:info@skillkwiz.com" className="hover:underline">
                  info@skillkwiz.com
                </a>
              </p>
              <p>
                Phone:{" "}
                <a href="tel:+919740377330" className="hover:underline">
                  +91-9740377330
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-blue-700/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 text-sm text-center text-blue-100">
          Copyright © 2025
        </div>
      </div>
    </footer>
  );
}
