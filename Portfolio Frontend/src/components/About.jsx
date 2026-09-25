import React from "react";
import skillsData from "../data/skills.json";
import { HiAcademicCap, HiBriefcase, HiCode, HiSparkles } from "react-icons/hi";

const About = () => {
  return (
    <section id="about" className="pt-20 pb-20 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-white">
          About <span className="text-[#a3e635]">Me</span>
        </h2>
        <p className="text-white/50 text-center text-base sm:text-lg mb-14 max-w-2xl mx-auto font-light">
          Background, academic foundation, and technical achievements.
        </p>

        {/* Unified Narrative Bio in One Cohesive Card */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="relative bg-gradient-to-br from-white/[0.04] to-white/[0.01] border border-white/10 rounded-3xl p-8 sm:p-10 hover:border-[#a3e635]/40 transition-all duration-300 shadow-xl">
            <p className="text-white/85 text-base sm:text-lg leading-relaxed font-light text-center">
              I am a Computer Science & Engineering student at{" "}
              <strong className="text-white font-medium">Nirma University (ITNU)</strong>, 
              passionate about architecting scalable full-stack applications and solving complex real-world problems. 
              With hands-on expertise in the{" "}
              <span className="text-[#a3e635] font-medium">MERN Stack</span>,{" "}
              <strong className="text-white font-medium">REST APIs</strong>,{" "}
              <span className="text-[#a3e635] font-medium">AWS</span>, and{" "}
              <strong className="text-white font-medium">AI-powered workflows</strong>, 
              I have engineered production-grade platforms including{" "}
              <strong className="text-white font-medium">Luxoria</strong> (luxury car rental),{" "}
              <strong className="text-white font-medium">Skillora</strong> (freelancer OS with Gemini AI), and{" "}
              <strong className="text-white font-medium">BookMyTable</strong> (high-concurrency reservation engine). 
              Driven by a deep focus on backend engineering and system design, I also actively practice competitive programming with{" "}
              <span className="text-[#a3e635] font-medium">500+ DSA problems solved</span> across platforms, holding ratings of{" "}
              <strong className="text-white font-medium">Pupil on Codeforces</strong> and{" "}
              <strong className="text-white font-medium">3-Star on CodeChef</strong>.
            </p>
          </div>
        </div>

        {/* Key Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16">
          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-[#a3e635]/50 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-[#a3e635]/10 flex items-center justify-center text-[#a3e635] text-2xl mb-4 group-hover:scale-110 transition-transform">
              <HiAcademicCap />
            </div>
            <h3 className="text-white font-bold text-lg mb-1">Education</h3>
            <p className="text-white/60 text-sm">B.Tech in CSE @ Nirma University</p>
            <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#a3e635]/15 text-[#a3e635]">
              CGPA: 7.62 / 10.00
            </span>
          </div>

          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-[#a3e635]/50 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-[#a3e635]/10 flex items-center justify-center text-[#a3e635] text-2xl mb-4 group-hover:scale-110 transition-transform">
              <HiBriefcase />
            </div>
            <h3 className="text-white font-bold text-lg mb-1">Internship</h3>
            <p className="text-white/60 text-sm">Techmicra IT Solutions</p>
            <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/10 text-white/80">
              Full Stack Web Developer
            </span>
          </div>

          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-[#a3e635]/50 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-[#a3e635]/10 flex items-center justify-center text-[#a3e635] text-2xl mb-4 group-hover:scale-110 transition-transform">
              <HiCode />
            </div>
            <h3 className="text-white font-bold text-lg mb-1">DSA & Problem Solving</h3>
            <p className="text-white/60 text-sm">Codeforces & CodeChef</p>
            <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#a3e635]/15 text-[#a3e635]">
              Pupil & 3-Star • 500+ Solved
            </span>
          </div>

          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-[#a3e635]/50 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-[#a3e635]/10 flex items-center justify-center text-[#a3e635] text-2xl mb-4 group-hover:scale-110 transition-transform">
              <HiSparkles />
            </div>
            <h3 className="text-white font-bold text-lg mb-1">National Finalist</h3>
            <p className="text-white/60 text-sm">Amalthea '25 (IIT Gandhinagar)</p>
            <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/10 text-white/80">
              Hackathon × Odoo
            </span>
          </div>
        </div>

        {/* Experience & Education Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
          {/* Work Experience */}
          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-8 hover:border-[#a3e635]/30 transition-all">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-[#a3e635]/10 rounded-xl text-[#a3e635] text-xl">
                <HiBriefcase />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Work Experience</h3>
                <p className="text-white/40 text-sm">Industry internship & hands-on development</p>
              </div>
            </div>

            <div className="border-l-2 border-[#a3e635]/40 pl-6 ml-2 space-y-4">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-xl font-bold text-white">Full Stack Web Developer Intern</h4>
                  <span className="text-xs px-3 py-1 bg-[#a3e635]/10 text-[#a3e635] rounded-full font-medium">
                    May 2026 – Jun 2026
                  </span>
                </div>
                <p className="text-[#a3e635] font-medium text-sm mt-0.5">
                  Techmicra IT Solutions • Ahmedabad, Gujarat
                </p>
              </div>

              <ul className="text-white/70 text-sm space-y-2.5 list-disc list-outside pl-4 font-light leading-relaxed">
                <li>
                  Developed full-stack web applications using the <strong className="text-white font-medium">MERN Stack</strong>: React.js, Node.js, Express.js, and MongoDB.
                </li>
                <li>
                  Built reusable React components with <strong className="text-white font-medium">React Hooks, React Router, and Redux</strong> for scalable state management.
                </li>
                <li>
                  Developed <strong className="text-white font-medium">REST APIs</strong>, implemented CRUD operations, and integrated secure user authentication.
                </li>
                <li>
                  Applied <strong className="text-white font-medium">MVC architecture</strong>, integrated MongoDB schemas, and utilized Git for version control and team collaboration.
                </li>
              </ul>
            </div>
          </div>

          {/* Education */}
          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-8 hover:border-[#a3e635]/30 transition-all">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-[#a3e635]/10 rounded-xl text-[#a3e635] text-xl">
                <HiAcademicCap />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Education</h3>
                <p className="text-white/40 text-sm">Academic background & foundation</p>
              </div>
            </div>

            <div className="border-l-2 border-[#a3e635]/40 pl-6 ml-2 space-y-4">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-xl font-bold text-white">B.Tech in Computer Science & Engineering</h4>
                  <span className="text-xs px-3 py-1 bg-[#a3e635]/10 text-[#a3e635] rounded-full font-medium">
                    2023 – 2027
                  </span>
                </div>
                <p className="text-[#a3e635] font-medium text-sm mt-0.5">
                  Nirma University (ITNU) • Ahmedabad, Gujarat
                </p>
                <p className="text-white/90 text-sm font-semibold mt-1">
                  CGPA: 7.62 / 10.00
                </p>
              </div>

              <div>
                <p className="text-white/50 text-xs uppercase tracking-wider mb-2 font-medium">
                  Relevant Coursework:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Data Structures",
                    "Algorithm Analysis",
                    "Web Development",
                    "DBMS",
                    "Machine Learning",
                    "OOP",
                    "Operating Systems",
                    "Computer Networks",
                    "Software Engineering",
                    "Cloud Computing",
                  ].map((course, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 bg-white/5 text-white/70 text-xs rounded-md border border-white/5"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements Section */}
        <div className="max-w-6xl mx-auto mb-16 bg-white/[0.02] border border-white/10 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="text-[#a3e635]">🏆</span> Key Achievements & Honors
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 bg-white/[0.02] border border-white/5 rounded-xl">
              <div className="text-[#a3e635] font-bold text-lg mb-1">
                Competitive Programming
              </div>
              <p className="text-white/70 text-sm leading-relaxed">
                Earned <strong className="text-white font-medium">Pupil</strong> and{" "}
                <strong className="text-white font-medium">3-Star</strong> ratings on Codeforces and CodeChef, respectively. Solved{" "}
                <strong className="text-white font-medium">500+ DSA problems</strong> across Codeforces, CodeChef, and LeetCode.
              </p>
            </div>

            <div className="p-5 bg-white/[0.02] border border-white/5 rounded-xl">
              <div className="text-[#a3e635] font-bold text-lg mb-1">
                Amalthea ’25 National Finalist
              </div>
              <p className="text-white/70 text-sm leading-relaxed">
                National Finalist at <strong className="text-white font-medium">IIT Gandhinagar</strong> in the flagship{" "}
                <strong className="text-white font-medium">Hackathon × Odoo</strong>, competing among hundreds of top university teams.
              </p>
            </div>

            <div className="p-5 bg-white/[0.02] border border-white/5 rounded-xl">
              <div className="text-[#a3e635] font-bold text-lg mb-1">
                National Hackathons
              </div>
              <p className="text-white/70 text-sm leading-relaxed">
                Shortlisted for <strong className="text-white font-medium">Smart India Hackathon (SIH ’25)</strong>. Actively participated in HACKaMINeD, EY Techathon 6.0, and the Razorpay Buildathon.
              </p>
            </div>
          </div>
        </div>

        {/* Technical Skills / Tech Stack Section */}
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
            Technical <span className="text-[#a3e635]">Skills</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillsData.map((category, index) => (
              <div
                key={index}
                className="bg-white/5 p-6 rounded-2xl border border-white/10 hover:border-[#a3e635]/50 transition-colors"
              >
                <h4 className="text-[#a3e635] font-bold mb-4 text-lg">
                  {category.category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-white/10 text-white/90 text-sm rounded-full border border-white/5 hover:bg-[#a3e635] hover:text-black transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
