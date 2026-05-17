"use client";

import Image from "next/image";
import { useCallback, useRef } from "react";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

const slides = [
  {
    title: "نگرانی از هزینه‌های تبلیغات",
    description:
      "برخی افراد ممکن است تصور کنند که تبلیغات، هزینه‌بر است؛ اما پرشین سایت با ارائه سود بالا، این هزینه‌ها را جبران می‌کند.",
    icon: "/expenses.png",
  },
  {
    title: "ترس از پیچیدگی مدیریت",
    description:
      "مدیران ممکن است نگران دشواری مدیریت کمپین‌ها باشند، اما ما تمامی فرآیندها را به ساده‌ترین شکل ممکن ارائه می‌دهیم.",
    icon: "/Fear-of-management-complexity.png",
  },
  {
    title: "تصور زمان‌بر بودن نتایج",
    description:
      "برخی از افراد نگران این هستند که نتایج تبلیغات دیر به دست آید، در حالی که پرشین سایت با سرعت بالا، شما را در دستیابی به نتایج مطلوب یاری می‌کند.",
    icon: "/Imagining-the-time-consuming-nature-of-the-results.png",
  },
  {
    title: "ناآگاهی از تأثیر تبلیغات",
    description:
      "بسیاری از افراد نمی‌دانند که کمپین‌های تبلیغاتی چگونه می‌توانند منجر به افزایش فروش شوند؛ ما این تأثیرات را به وضوح برای شما نمایش خواهیم داد.",
    icon: "/Ignorance-of-the-effect-of-advertising.png",
  },
  {
    title: "نبود استراتژی مشخص",
    description:
      "نگران هماهنگی با اهداف کسب‌وکار خود نباشید؛ پرشین سایت برنامه‌ای متناسب با نیازهای شما طراحی خواهد کرد.",
    icon: "/Lack-of-clear-strategy.png",
  },
  {
    title: "عدم تخصص تیم در تبلیغات",
    description:
      "اگر تیم شما تجربه کافی در زمینه تبلیغات ندارد، ما تمامی فرآیندها را به صورت حرفه‌ای و با کیفیت بالا انجام خواهیم داد.",
    icon: "/Advertising.png",
  },
  {
    title: "دغدغه هدر رفتن بودجه",
    description:
      "اگر نگران عدم کسب نتیجه هستید، پرشین سایت با برنامه‌ریزی دقیق به شما اطمینان می‌دهد که از بودجه خود به بهترین نحو استفاده خواهید کرد.",
    icon: "/Waste-of-funds.png",
  },
  {
    title: "نداشتن برنامه برای رشد",
    description:
      "اگر استراتژی مشخصی برای رشد ندارید، پرشین سایت نقشه راه جامعی برای شما طراحی خواهد کرد.",
    icon: "/Growth-plan.png",
  },
] as const;

const swiperSlides = [...slides, ...slides];

export function ServicesCards() {
  const swiperRef = useRef<SwiperType | null>(null);

  const handleSwiper = useCallback((instance: SwiperType) => {
    swiperRef.current = instance;
    instance.changeLanguageDirection("rtl");
    instance.autoplay?.start();
  }, []);

  const pauseAutoplay = useCallback(() => {
    swiperRef.current?.autoplay?.stop();
  }, []);

  const resumeAutoplay = useCallback(() => {
    swiperRef.current?.autoplay?.start();
  }, []);

  const goPrev = useCallback(() => {
    swiperRef.current?.slidePrev();
  }, []);

  const goNext = useCallback(() => {
    swiperRef.current?.slideNext();
  }, []);

  return (
    <div
      dir="rtl"
      className="services-swiper relative min-w-0 w-full max-w-full"
      onMouseEnter={pauseAutoplay}
      onMouseLeave={resumeAutoplay}
    >
      <Swiper
        className="obstacles-swiper w-full"
        dir="rtl"
        modules={[Autoplay]}
        loop
        loopAdditionalSlides={slides.length}
        loopPreventsSliding={false}
        speed={600}
        slidesPerView={1.3}
        spaceBetween={15}
        slidesPerGroup={1}
        watchOverflow={false}
        grabCursor
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        onSwiper={handleSwiper}
        breakpoints={{
          640: { slidesPerView: 2, spaceBetween: 18 },
          1024: { slidesPerView: 4, spaceBetween: 22 },
        }}
      >
        {swiperSlides.map((item, index) => (
          <SwiperSlide key={`${item.icon}-${index}`}>
            <ObstacleCard {...item} />
          </SwiperSlide>
        ))}
      </Swiper>

      <NavButton label="اسلاید قبلی" direction="prev" edge="right" onClick={goPrev} />
      <NavButton label="اسلاید بعدی" direction="next" edge="left" onClick={goNext} />
    </div>
  );
}

function ObstacleCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: string;
}) {
  return (
    <article className="obstacle-card flex h-full w-full flex-col items-center rounded-[16px] border border-[#f0f0f0] bg-white px-8 pb-8 pt-9 text-center shadow-none sm:rounded-[18px] sm:px-9 sm:pb-9 sm:pt-10">
      <div className="mb-6 flex h-12 w-12 shrink-0 items-center justify-center">
        <Image
          src={icon}
          alt=""
          width={48}
          height={48}
          className="size-12 object-contain"
          aria-hidden
        />
      </div>
      <h3 className="mb-2.5 text-[15px] font-bold leading-7 text-card-title">{title}</h3>
      <p className="text-[13px] font-normal leading-[1.6] text-card-body sm:text-sm sm:leading-[1.65]">
        {description}
      </p>
    </article>
  );
}

function NavButton({
  label,
  direction,
  edge,
  onClick,
}: {
  label: string;
  direction: "prev" | "next";
  edge: "left" | "right";
  onClick: () => void;
}) {
  const edgeClass =
    edge === "right" ? "right-0 translate-x-1/2" : "left-0 -translate-x-1/2";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`cursor-pointer absolute top-1/2 z-20 flex size-9 -translate-y-1/2 items-center justify-center rounded-lg border border-[#eeeeee] bg-white text-[#b0b0b0] shadow-[0_1px_4px_rgb(0_0_0/0.06)] transition hover:bg-gray-50 sm:size-10 ${edgeClass}`}
    >
      <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        {direction === "next" ? (
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        ) : (
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        )}
      </svg>
    </button>
  );
}
