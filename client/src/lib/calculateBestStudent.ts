/**
 * Calculate best student of the month based on attendance and scores
 */

interface AttendanceRecord {
  studentName: string;
  status: "Hadir" | "Sakit" | "Izin" | "Alpha";
}

interface ScoreRecord {
  studentName: string;
  score: number;
}

interface BestStudentResult {
  name: string;
  class: string;
  attendanceScore: number;
  academicScore: number;
  totalScore: number;
  reason: string;
}

export function calculateBestStudent(
  attendance: AttendanceRecord[],
  scores: ScoreRecord[],
  students: Array<{ name: string; class: string }>
): BestStudentResult | null {
  if (!attendance || !scores || !students) return null;

  // Calculate attendance percentage for each student
  const attendanceMap: Record<string, { hadir: number; total: number }> = {};

  attendance.forEach((record) => {
    if (!attendanceMap[record.studentName]) {
      attendanceMap[record.studentName] = { hadir: 0, total: 0 };
    }
    attendanceMap[record.studentName].total++;
    if (record.status === "Hadir") {
      attendanceMap[record.studentName].hadir++;
    }
  });

  // Calculate average score for each student
  const scoreMap: Record<string, { total: number; count: number }> = {};

  scores.forEach((record) => {
    if (!scoreMap[record.studentName]) {
      scoreMap[record.studentName] = { total: 0, count: 0 };
    }
    scoreMap[record.studentName].total += record.score || 0;
    scoreMap[record.studentName].count++;
  });

  // Calculate combined score
  let bestStudent: BestStudentResult | null = null;
  let highestScore = 0;

  students.forEach((student) => {
    const attendance_pct =
      (attendanceMap[student.name]?.hadir || 0) /
      (attendanceMap[student.name]?.total || 1);
    const academicAvg =
      (scoreMap[student.name]?.total || 0) /
      (scoreMap[student.name]?.count || 1);

    // Weighted score: 40% attendance, 60% academic
    const combinedScore = attendance_pct * 40 + (academicAvg / 100) * 60;

    if (combinedScore > highestScore) {
      highestScore = combinedScore;
      bestStudent = {
        name: student.name,
        class: student.class,
        attendanceScore: attendance_pct * 100,
        academicScore: academicAvg,
        totalScore: combinedScore,
        reason: generateReason(attendance_pct * 100, academicAvg),
      };
    }
  });

  return bestStudent;
}

function generateReason(attendance: number, academicScore: number): string {
  const reasons = [];

  if (attendance >= 95) {
    reasons.push("kehadiran sempurna");
  } else if (attendance >= 90) {
    reasons.push("kehadiran sangat baik");
  }

  if (academicScore >= 85) {
    reasons.push("prestasi akademik luar biasa");
  } else if (academicScore >= 80) {
    reasons.push("prestasi akademik sangat baik");
  }

  if (reasons.length === 0) {
    reasons.push("konsistensi dan dedikasi tinggi");
  }

  return `Dipilih karena ${reasons.join(" dan ")} sepanjang bulan ini.`;
}
