import { useEffect, useState, useMemo } from "react";
import { trpc } from "@/lib/trpc";
import { ChevronDown } from "lucide-react";
import TeacherCarousel from "@/components/TeacherCarousel";
import StudentCarousel from "@/components/StudentCarousel";
import AttendanceChart from "@/components/AttendanceChart";
import TopScores from "@/components/TopScores";
import BestStudentCard from "@/components/BestStudentCard";
import { calculateBestStudent } from "@/lib/calculateBestStudent";

export default function Home() {
  const [activeSection, setActiveSection] = useState("hero");
  const [isScrolled, setIsScrolled] = useState(false);

  // Fetch data from tRPC
  const schoolSettings = trpc.data.schoolSettings.useQuery();
  const students = trpc.data.students.useQuery();
  const subjects = trpc.data.subjects.useQuery();
  const attendance = trpc.data.attendance.useQuery();
  const scores = trpc.data.scores.useQuery();

  // Track scroll position for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ["hero", "teachers", "students", "attendance", "scores", "best-student"];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll to section
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
    }
  };

  // Calculate best student
  const bestStudent = useMemo(() => {
    if (students.data && attendance.data && scores.data) {
      return calculateBestStudent(
        attendance.data as any,
        scores.data as any,
        students.data as any
      );
    }
    return null;
  }, [students.data, attendance.data, scores.data]);

  // Prepare teacher data
  const teacherData = useMemo(() => {
    if (!schoolSettings.data || !subjects.data) return [];
    
    return subjects.data.map((subject: any, index: number) => ({
      id: `teacher-${index}`,
      name: (schoolSettings.data?.teacherName as string) || "Guru",
      subject: (subject.name as string) || "",
      nip: (schoolSettings.data?.teacherNIP as string) || undefined,
    }));
  }, [schoolSettings.data, subjects.data]);

  const sections = [
    { id: "hero", label: "Home" },
    { id: "teachers", label: "Pengajar" },
    { id: "students", label: "Siswa" },
    { id: "attendance", label: "Absensi" },
    { id: "scores", label: "Nilai" },
    { id: "best-student", label: "Terbaik" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[oklch(0.97_0.01_160)] via-[oklch(0.96_0.01_280)] to-[oklch(0.97_0.01_350)]">
      {/* Sticky Navigation Bar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="container flex items-center justify-between h-16 md:h-20">
          {/* Logo / Brand */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[oklch(0.70_0.08_280)] to-[oklch(0.65_0.12_280)] flex items-center justify-center">
              <span className="text-white text-sm font-bold">CI</span>
            </div>
            <span
              className="hidden sm:inline font-serif text-lg font-semibold"
              style={{ color: "oklch(0.30 0.02 280)" }}
            >
              Class Info
            </span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                  activeSection === section.id
                    ? "bg-[oklch(0.70_0.08_280)] text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {section.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 rounded-lg hover:bg-gray-100">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        className="pt-32 md:pt-40 pb-20 md:pb-32 px-4 md:px-0"
      >
        <div className="container max-w-4xl mx-auto text-center animate-fade-in-up">
          {/* School Name */}
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4 leading-tight">
            {(schoolSettings.data?.schoolName as string) || "Loading..."}
          </h1>

          {/* Decorative line */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-[oklch(0.70_0.08_280)]" />
            <span className="text-sm font-medium text-gray-600">
              Profil Kelas 2026/2027
            </span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-[oklch(0.70_0.08_280)]" />
          </div>

          {/* School Address */}
          <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed">
            {(schoolSettings.data?.address as string) || ""}
          </p>

          {/* Teacher Info Card */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 md:p-12 mb-12 shadow-lg border border-white/40">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-sm text-gray-600 mb-2">Guru Pengajar</p>
                <h3 className="text-2xl font-serif font-bold">
                  {(schoolSettings.data?.teacherName as string) || "—"}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  NIP: {(schoolSettings.data?.teacherNIP as string) || "—"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Kepala Sekolah</p>
                <h3 className="text-2xl font-serif font-bold">
                  {(schoolSettings.data?.principalName as string) || "—"}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  NIP: {(schoolSettings.data?.principalNIP as string) || "—"}
                </p>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="flex justify-center animate-bounce">
            <ChevronDown className="w-6 h-6 text-[oklch(0.70_0.08_280)]" />
          </div>
        </div>
      </section>

      {/* Teachers Section */}
      <section id="teachers" className="py-20 md:py-32 px-4 md:px-0">
        <div className="container">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-center mb-16">
            Pengajar
          </h2>
          <TeacherCarousel
            teachers={teacherData}
            isLoading={schoolSettings.isLoading || subjects.isLoading}
          />
        </div>
      </section>

      {/* Students Section */}
      <section id="students" className="py-20 md:py-32 px-4 md:px-0 bg-white/30">
        <div className="container">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-center mb-16">
            Siswa
          </h2>
          <StudentCarousel
            students={(students.data as any) || []}
            isLoading={students.isLoading}
          />
        </div>
      </section>

      {/* Attendance Section */}
      <section id="attendance" className="py-20 md:py-32 px-4 md:px-0">
        <div className="container">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-center mb-16">
            Infografik Absensi
          </h2>
          <AttendanceChart
            attendanceData={(attendance.data as any) || []}
            isLoading={attendance.isLoading}
          />
        </div>
      </section>

      {/* Scores Section */}
      <section id="scores" className="py-20 md:py-32 px-4 md:px-0 bg-white/30">
        <div className="container">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-center mb-16">
            Nilai Tertinggi
          </h2>
          <TopScores
            scoresData={(scores.data as any) || []}
            isLoading={scores.isLoading}
          />
        </div>
      </section>

      {/* Best Student Section */}
      <section id="best-student" className="py-20 md:py-32 px-4 md:px-0">
        <div className="container">
          <BestStudentCard
            student={bestStudent}
            isLoading={students.isLoading || attendance.isLoading || scores.isLoading}
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white/40 backdrop-blur-sm border-t border-white/20 py-12 px-4">
        <div className="container text-center text-gray-600 text-sm">
          <p>© 2026 Class Information Hub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
