import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface StudentCarouselProps {
  students: Array<{
    id: string;
    name: string;
    class: string;
    nis: string;
    gender: string;
    noUrut: number;
  }>;
  isLoading?: boolean;
}

export default function StudentCarousel({
  students,
  isLoading = false,
}: StudentCarouselProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-80">
        <div className="text-gray-500">Loading students...</div>
      </div>
    );
  }

  if (!students || students.length === 0) {
    return (
      <div className="flex items-center justify-center h-80">
        <div className="text-gray-500">No students found</div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        breakpoints={{
          640: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 24 },
        }}
        className="w-full"
      >
        {students.map((student, index) => (
          <SwiperSlide key={student.id || index}>
            <div
              className="animate-fade-in-scale"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 h-full shadow-lg border border-white/40 hover:shadow-xl transition-shadow duration-300 flex flex-col">
                {/* Avatar with initials */}
                <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[oklch(0.68_0.10_350)] to-[oklch(0.72_0.06_160)] flex items-center justify-center mx-auto mb-6">
                  <span className="text-4xl font-bold text-white">
                    {student.name.charAt(0)}
                  </span>
                </div>

                {/* Student Number */}
                <div className="text-center mb-4">
                  <span className="inline-block px-3 py-1 bg-[oklch(0.70_0.08_280)]/10 text-[oklch(0.70_0.08_280)] text-xs font-semibold rounded-full">
                    No. {student.noUrut}
                  </span>
                </div>

                {/* Name */}
                <h3 className="text-lg font-serif font-bold text-center mb-4">
                  {student.name}
                </h3>

                {/* Profile Details */}
                <div className="space-y-3 flex-grow">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Kelas</span>
                    <span className="font-semibold text-gray-800">
                      {student.class}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">NIS</span>
                    <span className="font-semibold text-gray-800">
                      {student.nis}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Jenis Kelamin</span>
                    <span className="font-semibold text-gray-800">
                      {student.gender === "L" ? "Laki-laki" : "Perempuan"}
                    </span>
                  </div>
                </div>

                {/* Decorative bottom line */}
                <div className="mt-6 pt-4 border-t border-gray-200/50" />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
