"use client";

import type React from "react";
import { useEffect, useRef, useState } from "react";
import { Info, Calendar, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import SuccessMessage from "@/components/success-message";

const employers = [
  {
    id: "microsoft",
    label: "Microsoft",
    logo: "/images/companies/microsoft.svg",
  },
  {
    id: "google",
    label: "Google",
    logo: "/images/homepage/google 1.svg",
  },
  {
    id: "amazon",
    label: "Amazon",
    logo: "/images/companies/amazon.svg",
  },
  {
    id: "facebook",
    label: "Facebook",
    logo: "/images/companies/facebook.svg",
  },
];

const MONTHS = [
  { value: 1, short: "Jan", label: "01 - Jan" },
  { value: 2, short: "Feb", label: "02 - Feb" },
  { value: 3, short: "Mar", label: "03 - Mar" },
  { value: 4, short: "Apr", label: "04 - Apr" },
  { value: 5, short: "May", label: "05 - May" },
  { value: 6, short: "Jun", label: "06 - Jun" },
  { value: 7, short: "Jul", label: "07 - Jul" },
  { value: 8, short: "Aug", label: "08 - Aug" },
  { value: 9, short: "Sep", label: "09 - Sep" },
  { value: 10, short: "Oct", label: "10 - Oct" },
  { value: 11, short: "Nov", label: "11 - Nov" },
  { value: 12, short: "Dec", label: "12 - Dec" },
];

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 11 }, (_, i) => CURRENT_YEAR + i);
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month, 0).getDate();
}

export default function ScheduleAssessment() {
  const [selectedCompany, setSelectedCompany] = useState<string>("microsoft");
  const [country, setCountry] = useState("India");
  const [zipCode, setZipCode] = useState("");
  const [centre, setCentre] = useState("");

  const [month, setMonth] = useState<number | "">("");
  const [day, setDay] = useState<number | "">("");
  const [year, setYear] = useState<number | "">("");

  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [viewMonth, setViewMonth] = useState<number>(new Date().getMonth() + 1);
  const [viewYear, setViewYear] = useState<number>(CURRENT_YEAR);
  const calendarRef = useRef<HTMLDivElement>(null);

  const [hour, setHour] = useState("");
  const [minute, setMinute] = useState("");
  const [period, setPeriod] = useState("AM");
  const [showSuccess, setShowSuccess] = useState(false);

  const selectedLabel =
    employers.find((e) => e.id === selectedCompany)?.label ?? "Microsoft";

  const maxDays =
    month !== ""
      ? getDaysInMonth(year !== "" ? year : CURRENT_YEAR, month)
      : 31;
  const dayOptions = Array.from({ length: maxDays }, (_, i) => i + 1);

  useEffect(() => {
    if (day !== "" && day > maxDays) {
      setDay(maxDays);
    }
  }, [maxDays, day]);

  useEffect(() => {
    if (!isCalendarOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(event.target as Node)
      ) {
        setIsCalendarOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsCalendarOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isCalendarOpen]);

  const handleToggleCalendar = () => {
    if (!isCalendarOpen) {
      if (month !== "") setViewMonth(month);
      if (year !== "") setViewYear(year);
    }
    setIsCalendarOpen((prev) => !prev);
  };

  const handlePrevMonth = () => {
    if (viewMonth === 1) {
      if (viewYear > YEARS[0]) {
        setViewMonth(12);
        setViewYear((y) => y - 1);
      }
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 12) {
      if (viewYear < YEARS[YEARS.length - 1]) {
        setViewMonth(1);
        setViewYear((y) => y + 1);
      }
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSelectCalendarDay = (d: number) => {
    setYear(viewYear);
    setMonth(viewMonth);
    setDay(d);
    setIsCalendarOpen(false);
  };

  const firstWeekday = new Date(viewYear, viewMonth - 1, 1).getDay();
  const daysInViewMonth = getDaysInMonth(viewYear, viewMonth);
  const calendarCells: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInViewMonth }, (_, i) => i + 1),
  ];

  const today = new Date();
  const formattedDate =
    month !== "" && day !== "" && year !== ""
      ? `${String(month).padStart(2, "0")}/${String(day).padStart(
          2,
          "0"
        )}/${year}`
      : "";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
  };

  return (
    <div className="text-white">
      <h1 className="text-2xl sm:text-3xl font-semibold text-center mb-1">
        Schedule Assessment
      </h1>
      <p className="text-center text-gray-200 text-sm mb-5">
        Register for your preferred skill assessment slot
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Message */}
        <p className="text-center text-sm sm:text-base">
          Great! Multiple employers have authorized you to take a skill
          assessment with SkillKwiz. Choose one. You can revisit this page to
          schedule for others.
        </p>

        {/* Company Selection with brand logos */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {employers.map((emp) => {
            const isSelected = selectedCompany === emp.id;
            return (
              <button
                key={emp.id}
                type="button"
                className={`flex items-center justify-center gap-2.5 bg-[#333333] rounded-md px-3 py-2.5 text-white hover:bg-[#444444] transition-colors ${
                  isSelected
                    ? "border-2 border-green-500"
                    : "border-2 border-transparent"
                }`}
                onClick={() => setSelectedCompany(emp.id)}
              >
                <span
                  className={`w-3 h-3 rounded-full shrink-0 ${
                    isSelected ? "bg-green-500" : "bg-gray-500"
                  }`}
                />
                <span className="w-6 h-6 rounded bg-white p-0.5 flex items-center justify-center shrink-0">
                  <img
                    src={emp.logo}
                    alt={`${emp.label} logo`}
                    className="w-full h-full object-contain"
                  />
                </span>
                <span className="text-sm font-medium">{emp.label}</span>
              </button>
            );
          })}
        </div>

        {/* Info Box */}
        <div className="bg-[#2d5184]/90 rounded-lg p-3.5 flex items-start gap-3">
          <Info className="w-5 h-5 text-white mt-0.5 shrink-0" />
          <p className="text-sm">
            {selectedLabel} has authorized you to take an assessment for C#, SQL
            Server, Web 2.0, and React.
          </p>
        </div>

        {/* Form Fields */}
        <div className="space-y-3.5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block mb-1.5 text-sm">Select Country</label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full bg-[#333333] rounded px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[#48caed]"
              >
                <option>India</option>
                <option>United States</option>
                <option>United Kingdom</option>
              </select>
            </div>

            <div>
              <label className="block mb-1.5 text-sm">Select Zip Code</label>
              <select
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value)}
                className="w-full bg-[#333333] rounded px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[#48caed]"
              >
                <option value="">Enter your area&apos;s Zip code</option>
                <option value="560041">560041</option>
                <option value="110001">110001</option>
                <option value="110002">110002</option>
              </select>
            </div>

            <div>
              <label className="block mb-1.5 text-sm">
                Select Testing Centre
              </label>
              <select
                value={centre}
                onChange={(e) => setCentre(e.target.value)}
                className="w-full bg-[#333333] rounded px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[#48caed]"
              >
                <option value="">Enter your Centre</option>
                <option value="Jayanagar Centre">Jayanagar Centre</option>
                <option value="Centre 1">Centre 1</option>
                <option value="Centre 2">Centre 2</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Select a Date: 12 months, 1-31 days, year dropdown + interactive calendar */}
            <div ref={calendarRef} className="relative">
              <label className="block mb-1.5 text-sm">Select a Date</label>
              <div className="flex items-center bg-[#333333] rounded px-3 py-2 text-white gap-1">
                <select
                  aria-label="Select month"
                  value={month}
                  onChange={(e) =>
                    setMonth(e.target.value ? Number(e.target.value) : "")
                  }
                  className="bg-[#333333] text-sm focus:outline-none cursor-pointer flex-1 min-w-0"
                >
                  <option value="">MM</option>
                  {MONTHS.map((m) => (
                    <option key={m.value} value={m.value}>
                      {m.label}
                    </option>
                  ))}
                </select>
                <span className="text-gray-400">|</span>
                <select
                  aria-label="Select day"
                  value={day}
                  onChange={(e) =>
                    setDay(e.target.value ? Number(e.target.value) : "")
                  }
                  className="bg-[#333333] text-sm focus:outline-none cursor-pointer w-16 text-center"
                >
                  <option value="">DD</option>
                  {dayOptions.map((d) => (
                    <option key={d} value={d}>
                      {String(d).padStart(2, "0")}
                    </option>
                  ))}
                </select>
                <span className="text-gray-400">|</span>
                <select
                  aria-label="Select year"
                  value={year}
                  onChange={(e) =>
                    setYear(e.target.value ? Number(e.target.value) : "")
                  }
                  className="bg-[#333333] text-sm focus:outline-none cursor-pointer w-20 text-center"
                >
                  <option value="">YYYY</option>
                  {YEARS.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleToggleCalendar}
                  aria-label="Open calendar picker"
                  aria-expanded={isCalendarOpen}
                  className="ml-auto p-1 rounded hover:bg-[#444444] text-gray-200 hover:text-white transition-colors shrink-0"
                >
                  <Calendar className="w-5 h-5" />
                </button>
              </div>

              {/* Interactive Calendar Popover */}
              {isCalendarOpen && (
                <div className="absolute right-0 bottom-full mb-2 z-50 w-72 rounded-xl bg-white text-gray-900 shadow-2xl border border-gray-200 p-3">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <button
                      type="button"
                      onClick={handlePrevMonth}
                      aria-label="Previous month"
                      className="p-1 rounded hover:bg-gray-100 text-gray-700"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-1.5">
                      <select
                        aria-label="Calendar month"
                        value={viewMonth}
                        onChange={(e) => setViewMonth(Number(e.target.value))}
                        className="text-sm font-medium bg-gray-100 rounded px-1.5 py-1 focus:outline-none focus:ring-2 focus:ring-[#2a8bea]"
                      >
                        {MONTHS.map((m) => (
                          <option key={m.value} value={m.value}>
                            {m.short}
                          </option>
                        ))}
                      </select>
                      <select
                        aria-label="Calendar year"
                        value={viewYear}
                        onChange={(e) => setViewYear(Number(e.target.value))}
                        className="text-sm font-medium bg-gray-100 rounded px-1.5 py-1 focus:outline-none focus:ring-2 focus:ring-[#2a8bea]"
                      >
                        {YEARS.map((y) => (
                          <option key={y} value={y}>
                            {y}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="button"
                      onClick={handleNextMonth}
                      aria-label="Next month"
                      className="p-1 rounded hover:bg-gray-100 text-gray-700"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-gray-500 mb-1">
                    {WEEKDAYS.map((wd) => (
                      <div key={wd} className="py-1">
                        {wd}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-sm">
                    {calendarCells.map((cell, idx) => {
                      if (cell === null) {
                        return <div key={`empty-${idx}`} />;
                      }
                      const isSelected =
                        year === viewYear &&
                        month === viewMonth &&
                        day === cell;
                      const isToday =
                        today.getFullYear() === viewYear &&
                        today.getMonth() + 1 === viewMonth &&
                        today.getDate() === cell;
                      return (
                        <button
                          key={cell}
                          type="button"
                          onClick={() => handleSelectCalendarDay(cell)}
                          className={`h-8 w-8 mx-auto rounded-full flex items-center justify-center transition-colors ${
                            isSelected
                              ? "bg-[#00418d] text-white font-semibold"
                              : isToday
                              ? "border border-[#00418d] text-[#00418d] font-medium hover:bg-blue-50"
                              : "hover:bg-gray-100 text-gray-800"
                          }`}
                        >
                          {cell}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div>
              <label className="block mb-1.5 text-sm">Select Time</label>
              <div className="flex items-center bg-[#333333] rounded px-4 py-2 text-white">
                <input
                  type="text"
                  placeholder="03"
                  maxLength={2}
                  value={hour}
                  onChange={(e) => setHour(e.target.value)}
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1 text-gray-400">|</span>
                <input
                  type="text"
                  placeholder="35"
                  maxLength={2}
                  value={minute}
                  onChange={(e) => setMinute(e.target.value)}
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1 text-gray-400">|</span>
                <select
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="bg-[#333333] focus:outline-none text-center"
                >
                  <option value="AM">AM</option>
                  <option value="PM">PM</option>
                </select>
                <Clock className="ml-auto w-5 h-5 text-gray-300" />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center pt-2">
          <button
            type="submit"
            className="px-16 py-2.5 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90 font-medium"
          >
            Submit
          </button>
        </div>
      </form>

      <SuccessMessage
        isOpen={showSuccess}
        title="Thank You!"
        message={`Your ${selectedLabel} skill assessment slot${
          formattedDate ? ` on ${formattedDate}` : ""
        }${centre ? ` at ${centre}` : ""} has been scheduled successfully.`}
        buttonText="Close"
        onContinue={() => setShowSuccess(false)}
        onClose={() => setShowSuccess(false)}
      />
    </div>
  );
}
