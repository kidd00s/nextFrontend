"use client"

import { ButtonCTA } from "@/components/ButtonCTA/ButtonCTA"
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";

import { Navigation, Pagination, Autoplay } from "swiper/modules";
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const photos = [
    "/img/opinion_1.png",
    "/img/opinion_2.png",
    "/img/opinion_3.png",
    "/img/opinion_4.png",
    "/img/opinion_5.png"
]

function PhotoSwiper() {
    return (
        <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            loop
            grabCursor
            navigation
            pagination={{ clickable: true }}
            slidesPerView={3}
            spaceBetween={24}
            centeredSlides
            autoplay={{ delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        >
            {photos.map((src) => (
                <SwiperSlide className="swiper-slide" key={src}>
                    <Image className="swiper-img" width={300} height={200} src={src} alt="" loading="eager" />
                </SwiperSlide>
            ))}
        </Swiper>
    )
}

export function Reviews() {

    return (
        <section className="reviews">
            <div className="container">
                <p className="subtitle">ВІДГУКИ</p>

                <div className="reviews-row">
                    <p className="title">Що кажуть студенти</p>

                    <div className="btns-row">
                        <ButtonCTA />
                    </div>
                </div>


                <PhotoSwiper />

            </div>
        </section>
    )
}