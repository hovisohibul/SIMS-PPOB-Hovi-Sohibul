import React from "react";
import { Scrollbar, Autoplay } from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/scrollbar";
import Image from "next/image";
import { useAllBanner } from "@/data/banner";

export default function Slider() {
  const { bannerItems } = useAllBanner();

  return (
    <div className="flex items-center justify-center">
      <Swiper
        modules={[Scrollbar, Autoplay]}
        spaceBetween={30}
        breakpoints={{
          0: {
            slidesPerView: 1,
            spaceBetween: 10,
          },
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
        }}
        autoplay={{
          delay: 1500,
        }}
        scrollbar={{ draggable: true }}
      >
        {bannerItems?.map((item, idx) => (
          <SwiperSlide key={idx} className="w-full">
            <div className="overflow-hidden rounded-lg md:w-[450px] w-[430px]">
              <Image
                src={item?.banner_image}
                alt={`banner-${idx + 1}`}
                width={900}
                height={900}
                className="size-full"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
