"use client";

import { useState } from "react";
import { Search, MapPin, Download } from "lucide-react";

const allCandidates = [
  {
    id: 1,
    name: "K. Pradeep Kishor",
    initial: "P",
    gender: "male" as const,
    company: "SkillKwiz",
    skills: ["C#", "Java", "SQL"],
    percentile: 85,
    location: "Bangalore",
    color: "bg-green-600",
  },
  {
    id: 2,
    name: "Manoj",
    initial: "M",
    gender: "male" as const,
    company: "SkillKwiz",
    skills: ["C#", "Java", "SQL"],
    percentile: 85,
    location: "Bangalore",
    color: "bg-yellow-600",
  },
  {
    id: 3,
    name: "Kasiro",
    initial: "K",
    gender: "female" as const,
    company: "SkillKwiz",
    skills: ["C#", "Java", "SQL"],
    percentile: 85,
    location: "Bangalore",
    color: "bg-teal-600",
  },
  {
    id: 4,
    name: "Ravi",
    initial: "R",
    gender: "male" as const,
    company: "SkillKwiz",
    skills: ["C#", "Java", "SQL"],
    percentile: 85,
    location: "Bangalore",
    color: "bg-blue-800",
  },
];

export default function EmployerCandidateList() {
  const [query, setQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [selectedGenders, setSelectedGenders] = useState<string[]>([
    "male",
    "female",
  ]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const toggleGender = (gender: string) => {
    setSelectedGenders((prev) =>
      prev.includes(gender)
        ? prev.filter((g) => g !== gender)
        : [...prev, gender]
    );
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleClear = () => {
    setQuery("");
    setLocationQuery("");
    setSelectedGenders(["male", "female"]);
    setSelectedSkills([]);
  };

  const filteredCandidates = allCandidates.filter((c) => {
    const q = query.trim().toLowerCase();
    const loc = locationQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.skills.some((s) => s.toLowerCase().includes(q));
    const matchesLoc = !loc || c.location.toLowerCase().includes(loc);
    const matchesGender =
      selectedGenders.length === 0 || selectedGenders.includes(c.gender);
    const matchesSkills =
      selectedSkills.length === 0 ||
      selectedSkills.every((s) => c.skills.includes(s));
    return matchesQuery && matchesLoc && matchesGender && matchesSkills;
  });

  return (
    <div className="text-white">
      {/* Search Bar */}
      <div className="bg-[#1a2b4a] rounded-xl md:rounded-full overflow-hidden mb-5">
        <div className="grid grid-cols-1 md:grid-cols-4">
          <div className="flex items-center px-4 py-2.5 border-b md:border-b-0 md:border-r border-gray-600">
            <Search className="w-4 h-4 mr-2 text-gray-400 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Name or Skill"
              className="bg-transparent w-full text-sm focus:outline-none text-white"
            />
          </div>
          <div className="flex items-center px-4 py-2.5 border-b md:border-b-0 md:border-r border-gray-600">
            <MapPin className="w-4 h-4 mr-2 text-gray-400 shrink-0" />
            <input
              type="text"
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              placeholder="Location"
              className="bg-transparent w-full text-sm focus:outline-none text-white"
            />
          </div>
          <div className="flex items-center px-4 py-2.5 border-b md:border-b-0 md:border-r border-gray-600">
            <select className="w-full bg-[#1a2b4a] text-sm focus:outline-none text-white">
              <option value="">Job Family</option>
              <option value="software">Software Development</option>
              <option value="data">Data Science</option>
              <option value="design">Design</option>
            </select>
          </div>
          <div className="flex items-center justify-between px-4 py-2.5 gap-2">
            <button
              type="button"
              onClick={handleClear}
              className="text-sm text-white hover:text-gray-300"
            >
              Clear
            </button>
            <button
              type="button"
              className="bg-[#00bcd4] text-white text-sm px-5 py-1 rounded-full hover:bg-[#00a5bb] transition-colors"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {/* Filter Section */}
        <div className="md:col-span-1">
          <div className="bg-[#4a63b3] rounded-lg overflow-hidden">
            <div className="p-3.5 text-lg font-medium">Filter</div>

            <div className="border-t border-blue-400/50 p-3.5">
              <h3 className="text-sm font-semibold mb-2">Gender</h3>
              <div className="space-y-1.5 text-sm">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedGenders.includes("male")}
                    onChange={() => toggleGender("male")}
                    className="w-4 h-4 mr-2"
                  />
                  Male
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedGenders.includes("female")}
                    onChange={() => toggleGender("female")}
                    className="w-4 h-4 mr-2"
                  />
                  Female
                </label>
              </div>
            </div>

            <div className="border-t border-blue-400/50 p-3.5">
              <h3 className="text-sm font-semibold mb-2">Skills</h3>
              <div className="space-y-1.5 text-sm">
                {["C#", "Java", "SQL", "Python"].map((skill) => (
                  <label
                    key={skill}
                    className="flex items-center cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedSkills.includes(skill)}
                      onChange={() => toggleSkill(skill)}
                      className="w-4 h-4 mr-2"
                    />
                    {skill}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Candidate List */}
        <div className="md:col-span-3 space-y-3">
          {filteredCandidates.length === 0 ? (
            <div className="bg-[#4a63b3]/80 rounded-lg p-6 text-center text-sm">
              No candidates match the selected filters.
            </div>
          ) : (
            filteredCandidates.map((candidate) => (
              <div
                key={candidate.id}
                className="bg-[#4a63b3]/85 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-11 h-11 rounded-full shrink-0 ${candidate.color} flex items-center justify-center text-white text-xl font-bold`}
                  >
                    {candidate.initial}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-medium truncate">
                      {candidate.name}
                    </h3>
                    <p className="text-gray-200 text-sm">{candidate.company}</p>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs sm:text-sm">
                      <span>Skills: {candidate.skills.join(", ")}</span>
                      <span className="text-gray-300">|</span>
                      <span>Percentile Score: {candidate.percentile}</span>
                      <span className="text-gray-300">|</span>
                      <span className="inline-flex items-center">
                        <MapPin className="w-3.5 h-3.5 mr-1" />
                        {candidate.location}
                      </span>
                    </div>
                  </div>
                </div>
                <a
                  href="/sample-report.pdf"
                  download={`SkillKwiz-Report-${candidate.name.replace(
                    /[^a-zA-Z0-9]+/g,
                    "-"
                  )}.pdf`}
                  className="inline-flex items-center justify-center gap-2 bg-[#00bcd4] text-white px-4 py-2 rounded-lg hover:bg-[#00a5bb] transition-colors text-sm font-medium shrink-0"
                >
                  <Download className="w-4 h-4" />
                  View Report
                </a>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
