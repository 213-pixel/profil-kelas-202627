import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface TeacherCarouselProps {
  teachers: Array<{
    id: string;
    name: string;
    subject: string;
    nip?: string;
  }>;
  isLoading?: boolean;
}

export default function TeacherCarousel({
  teachers,
  isLoading = false,
}: TeacherCarouselProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading teachers...</div>
      </div>
    );
  }

  if (!teachers || teachers.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">No teachers found</div>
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
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        breakpoints={{
          640: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 24 },
        }}
        className="w-full"
      >
        {teachers.map((teacher, index) => (
          <SwiperSlide key={teacher.id || index}>
            <div
              className="animate-fade-in-scale"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 h-full shadow-lg border border-white/40 hover:shadow-xl transition-shadow duration-300">
                {/* Avatar */}
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[oklch(0.70_0.08_280)] to-[oklch(0.65_0.12_280)] flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-white">
                    {teacher.name.charAt(0)}
                  </span>
                </div>

                {/* Name */}
                <h3 className="text-xl font-serif font-bold text-center mb-2">
                  {teacher.name}
                </h3>

                {/* Subject */}
                <p className="text-sm text-gray-600 text-center mb-4">
                  {teacher.subject}
                </p>

                {/* NIP */}
                {teacher.nip && (
                  <p className="text-xs text-gray-500 text-center border-t pt-4">
                    NIP: {teacher.nip}
                  </p>
                )}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
