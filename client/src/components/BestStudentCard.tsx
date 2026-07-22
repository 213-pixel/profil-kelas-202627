import { Star, Sparkles } from "lucide-react";

interface BestStudentData {
  name: string;
  class: string;
  attendanceScore: number;
  academicScore: number;
  totalScore: number;
  reason: string;
}

interface BestStudentCardProps {
  student: BestStudentData | null;
  isLoading?: boolean;
}

export default function BestStudentCard({
  student,
  isLoading = false,
}: BestStudentCardProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-gray-500">Loading best student data...</div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-gray-500">No best student data available</div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto animate-fade-in-up">
      {/* Special Card Treatment */}
      <div className="relative">
        {/* Decorative background glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.70_0.08_280)]/20 to-[oklch(0.68_0.10_350)]/20 rounded-3xl blur-2xl" />

        {/* Main Card */}
        <div className="relative bg-gradient-to-br from-white/80 to-white/60 backdrop-blur-md rounded-3xl p-12 shadow-2xl border border-white/40">
          {/* Decorative corner brackets */}
          <div className="absolute top-6 left-6 w-8 h-8 border-l-2 border-t-2 border-[oklch(0.70_0.08_280)]" />
          <div className="absolute bottom-6 right-6 w-8 h-8 border-r-2 border-b-2 border-[oklch(0.70_0.08_280)]" />

          {/* Header with stars */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-[oklch(0.70_0.08_280)]" />
              <h2 className="text-3xl font-serif font-bold">
                Siswa Terbaik Bulan Ini
              </h2>
              <Sparkles className="w-6 h-6 text-[oklch(0.70_0.08_280)]" />
            </div>
            <div className="flex items-center justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-[oklch(0.70_0.08_280)] text-[oklch(0.70_0.08_280)]"
                />
              ))}
            </div>
          </div>

          {/* Student Avatar */}
          <div className="flex justify-center mb-8">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[oklch(0.70_0.08_280)] to-[oklch(0.68_0.10_350)] flex items-center justify-center shadow-lg">
              <span className="text-6xl font-bold text-white">
                {student.name.charAt(0)}
              </span>
            </div>
          </div>

          {/* Student Name */}
          <h3 className="text-3xl font-serif font-bold text-center mb-2">
            {student.name}
          </h3>

          {/* Class */}
          <p className="text-center text-gray-600 mb-8">Kelas {student.class}</p>

          {/* Decorative divider */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[oklch(0.70_0.08_280)]" />
            <span className="text-sm text-gray-500">Pencapaian</span>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[oklch(0.70_0.08_280)]" />
          </div>

          {/* Score Breakdown */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {/* Attendance Score */}
            <div className="bg-gradient-to-br from-[oklch(0.72_0.06_160)]/10 to-[oklch(0.72_0.06_160)]/5 rounded-2xl p-6 text-center">
              <p className="text-sm text-gray-600 mb-2">Kehadiran</p>
              <p className="text-3xl font-bold text-[oklch(0.72_0.06_160)]">
                {Math.round(student.attendanceScore)}%
              </p>
            </div>

            {/* Academic Score */}
            <div className="bg-gradient-to-br from-[oklch(0.70_0.08_280)]/10 to-[oklch(0.70_0.08_280)]/5 rounded-2xl p-6 text-center">
              <p className="text-sm text-gray-600 mb-2">Akademik</p>
              <p className="text-3xl font-bold text-[oklch(0.70_0.08_280)]">
                {Math.round(student.academicScore)}
              </p>
            </div>

            {/* Total Score */}
            <div className="bg-gradient-to-br from-[oklch(0.68_0.10_350)]/10 to-[oklch(0.68_0.10_350)]/5 rounded-2xl p-6 text-center">
              <p className="text-sm text-gray-600 mb-2">Total</p>
              <p className="text-3xl font-bold text-[oklch(0.68_0.10_350)]">
                {Math.round(student.totalScore)}
              </p>
            </div>
          </div>

          {/* Reason */}
          <div className="bg-white/40 rounded-2xl p-6 mb-8">
            <p className="text-sm text-gray-600 mb-2">Alasan Penghargaan</p>
            <p className="text-lg text-gray-800 leading-relaxed">
              {student.reason}
            </p>
          </div>

          {/* Bottom decorative element */}
          <div className="text-center">
            <div className="inline-block px-6 py-2 bg-gradient-to-r from-[oklch(0.70_0.08_280)] to-[oklch(0.68_0.10_350)] text-white rounded-full text-sm font-semibold">
              🎉 Selamat! 🎉
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
