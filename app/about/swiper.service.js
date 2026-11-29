"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import photo1 from "../img/opinion_1.png";
import photo2 from "../img/opinion_2.png";
import photo3 from "../img/opinion_3.png";
import photo4 from "../img/opinion_4.png";
import photo5 from "../img/opinion_5.png";

const photos = [photo1, photo2, photo3, photo4, photo5];

export default function PhotoSwiper() {
    return (
        <Swiper
            className="photo-swiper"
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            loop
            breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
            }}
        >
            {photos.map((photo, i) => (
                <SwiperSlide key={i}>
                    <Image src={photo} alt="" className="photo-swiper__img" />
                </SwiperSlide>
            ))}
        </Swiper>
    );
}