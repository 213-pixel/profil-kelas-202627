import { useEffect, useRef, useState } from "react";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  ChartEvent,
  ActiveElement,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

interface AttendanceData {
  date: string;
  class: string;
  subject: string;
  studentName: string;
  status: "Hadir" | "Sakit" | "Izin" | "Alpha";
}

interface AttendanceChartProps {
  attendanceData: AttendanceData[];
  isLoading?: boolean;
}

export default function AttendanceChart({
  attendanceData,
  isLoading = false,
}: AttendanceChartProps) {
  const chartRef = useRef<ChartJS<"bar"> | null>(null);
  const [chartSize, setChartSize] = useState({ width: 0, height: 0 });

  // Handle window resize for responsive charts
  useEffect(() => {
    const handleResize = () => {
      if (chartRef.current) {
        chartRef.current.resize();
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-gray-500">Loading attendance data...</div>
      </div>
    );
  }

  if (!attendanceData || attendanceData.length === 0) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-gray-500">No attendance data available</div>
      </div>
    );
  }

  // Aggregate attendance by status
  const statusCounts = {
    Hadir: 0,
    Sakit: 0,
    Izin: 0,
    Alpha: 0,
  };

  attendanceData.forEach((record) => {
    statusCounts[record.status]++;
  });

  // Aggregate attendance by student
  const studentAttendance: Record<string, typeof statusCounts> = {};

  attendanceData.forEach((record) => {
    if (!studentAttendance[record.studentName]) {
      studentAttendance[record.studentName] = {
        Hadir: 0,
        Sakit: 0,
        Izin: 0,
        Alpha: 0,
      };
    }
    studentAttendance[record.studentName][record.status]++;
  });

  // Prepare bar chart data (per student)
  const studentNames = Object.keys(studentAttendance).slice(0, 10); // Limit to 10 students
  const barChartData = {
    labels: studentNames,
    datasets: [
      {
        label: "Hadir",
        data: studentNames.map((name) => studentAttendance[name].Hadir),
        backgroundColor: "oklch(0.72 0.06 160)",
        borderRadius: 8,
      },
      {
        label: "Sakit",
        data: studentNames.map((name) => studentAttendance[name].Sakit),
        backgroundColor: "oklch(0.68 0.10 350)",
        borderRadius: 8,
      },
      {
        label: "Izin",
        data: studentNames.map((name) => studentAttendance[name].Izin),
        backgroundColor: "oklch(0.70 0.08 280)",
        borderRadius: 8,
      },
      {
        label: "Alpha",
        data: studentNames.map((name) => studentAttendance[name].Alpha),
        backgroundColor: "oklch(0.60 0.18 25)",
        borderRadius: 8,
      },
    ],
  };

  // Prepare doughnut chart data (overall)
  const doughnutChartData = {
    labels: ["Hadir", "Sakit", "Izin", "Alpha"],
    datasets: [
      {
        data: [
          statusCounts.Hadir,
          statusCounts.Sakit,
          statusCounts.Izin,
          statusCounts.Alpha,
        ],
        backgroundColor: [
          "oklch(0.72 0.06 160)",
          "oklch(0.68 0.10 350)",
          "oklch(0.70 0.08 280)",
          "oklch(0.60 0.18 25)",
        ],
        borderColor: "white",
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          font: { size: 12, family: "Georgia, serif" },
          color: "oklch(0.30 0.02 280)",
          padding: 16,
        },
      },
      tooltip: {
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        titleFont: { size: 14, family: "Georgia, serif" },
        bodyFont: { size: 12 },
        padding: 12,
        borderRadius: 8,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: "rgba(0, 0, 0, 0.05)",
        },
        ticks: {
          color: "oklch(0.45 0.02 280)",
          font: { size: 11 },
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: "oklch(0.45 0.02 280)",
          font: { size: 11 },
        },
      },
    },
  };

  return (
    <div className="space-y-12">
      {/* Overall Attendance Summary */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Summary Cards */}
        <div className="space-y-4">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/40">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Hadir</p>
                <p className="text-3xl font-bold text-[oklch(0.72_0.06_160)]">
                  {statusCounts.Hadir}
                </p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-[oklch(0.72_0.06_160)]/10" />
            </div>
          </div>
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/40">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Sakit</p>
                <p className="text-3xl font-bold text-[oklch(0.68_0.10_350)]">
                  {statusCounts.Sakit}
                </p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-[oklch(0.68_0.10_350)]/10" />
            </div>
          </div>
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/40">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Izin</p>
                <p className="text-3xl font-bold text-[oklch(0.70_0.08_280)]">
                  {statusCounts.Izin}
                </p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-[oklch(0.70_0.08_280)]/10" />
            </div>
          </div>
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/40">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Alpha</p>
                <p className="text-3xl font-bold text-[oklch(0.60_0.18_25)]">
                  {statusCounts.Alpha}
                </p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-[oklch(0.60_0.18_25)]/10" />
            </div>
          </div>
        </div>

        {/* Doughnut Chart */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/40 flex items-center justify-center animate-fade-in-up">
          <div className="w-full h-64">
            <Doughnut data={doughnutChartData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Per-Student Bar Chart */}
      <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/40 animate-fade-in-up">
        <h3 className="text-2xl font-serif font-bold mb-6">
          Absensi Per Siswa
        </h3>
        <div className="h-96">
          <Bar ref={chartRef} data={barChartData} options={chartOptions} />
        </div>
      </div>
    </div>
  );
}
