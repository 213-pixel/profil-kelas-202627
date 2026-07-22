import { useMemo } from "react";
import { Trophy, Award } from "lucide-react";

interface ScoreData {
  studentName: string;
  score: number;
  subject: string;
  category: string;
}

interface TopScoresProps {
  scoresData: Array<{
    studentName: string;
    score: number;
    subject: string;
    category: string;
  }>;
  isLoading?: boolean;
}

export default function TopScores({
  scoresData,
  isLoading = false,
}: TopScoresProps) {
  // Calculate top scores by subject
  const topScoresBySubject = useMemo(() => {
    if (!scoresData || scoresData.length === 0) return {};

    const subjects: Record<string, ScoreData[]> = {};

    scoresData.forEach((record) => {
      if (!subjects[record.subject]) {
        subjects[record.subject] = [];
      }
      subjects[record.subject].push(record);
    });

    // Get top 3 scores per subject
    const result: Record<string, ScoreData[]> = {};
    Object.entries(subjects).forEach(([subject, scores]) => {
      result[subject] = scores
        .sort((a, b) => (b.score || 0) - (a.score || 0))
        .slice(0, 3);
    });

    return result;
  }, [scoresData]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-gray-500">Loading scores...</div>
      </div>
    );
  }

  if (!scoresData || scoresData.length === 0) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-gray-500">No scores available</div>
      </div>
    );
  }

  const subjects = Object.keys(topScoresBySubject);

  return (
    <div className="space-y-8">
      {subjects.map((subject, subjectIndex) => (
        <div
          key={subject}
          className="animate-fade-in-up"
          style={{
            animationDelay: `${subjectIndex * 100}ms`,
          }}
        >
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/40">
            {/* Subject Title */}
            <h3 className="text-2xl font-serif font-bold mb-6 flex items-center gap-3">
              <Trophy className="w-6 h-6 text-[oklch(0.70_0.08_280)]" />
              {subject}
            </h3>

            {/* Top Scores Grid */}
            <div className="grid md:grid-cols-3 gap-6">
              {topScoresBySubject[subject].map((score, index) => {
                const medals = ["🥇", "🥈", "🥉"];
                const bgColors = [
                  "from-[oklch(0.70_0.08_280)] to-[oklch(0.65_0.12_280)]",
                  "from-gray-400 to-gray-500",
                  "from-[oklch(0.68_0.10_350)] to-[oklch(0.65_0.12_280)]",
                ];

                return (
                  <div
                    key={`${score.studentName}-${index}`}
                    className="relative"
                  >
                    {/* Medal Badge */}
                    <div className="absolute -top-4 -right-4 text-4xl z-10">
                      {medals[index]}
                    </div>

                    {/* Card */}
                    <div
                      className={`bg-gradient-to-br ${bgColors[index]} rounded-2xl p-6 text-white h-full flex flex-col justify-between hover:shadow-xl transition-shadow duration-300`}
                    >
                      {/* Rank */}
                      <div className="text-sm font-semibold opacity-90">
                        Peringkat {index + 1}
                      </div>

                      {/* Student Name */}
                      <div className="my-4">
                        <h4 className="text-xl font-serif font-bold">
                          {score.studentName}
                        </h4>
                      </div>

                      {/* Score */}
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-bold">
                          {Math.round(score.score || 0)}
                        </span>
                        <span className="text-sm opacity-90">/100</span>
                      </div>

                      {/* Category */}
                      <div className="mt-4 pt-4 border-t border-white/30">
                        <p className="text-xs opacity-80">{score.category}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
