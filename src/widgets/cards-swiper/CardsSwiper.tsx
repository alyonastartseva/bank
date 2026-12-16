import { useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import CardComponent from "@/widgets/card/CardComponent";
import type { cardType } from "@/shared/types/cardType";
import swiperStyles from "@/shared/styles/swiper.module.css";

export type CardsSwiperProps = {
  cards: cardType[];
};
export const CardsSwiper = ({ cards }: CardsSwiperProps) => {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

  return (
    <div className={swiperStyles.swiperWrapper}>
      <Swiper
        className={swiperStyles.cardsSwiper}
        spaceBetween={16}
        slidesPerView={isDesktop ? 1 : 1.15}
        centeredSlides={isDesktop}
        grabCursor
        modules={[Navigation, Pagination]}
        navigation={{
          prevEl: `.${swiperStyles.customPrev}`,
          nextEl: `.${swiperStyles.customNext}`,
        }}
        pagination={{ clickable: true }}
      >
        {cards.map((card) => (
          <SwiperSlide key={card.id}>
            <CardComponent
              card={card}
              hideBg
              variant={isDesktop ? "desktop" : "default"}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <button
        type="button"
        className={swiperStyles.customPrev}
        aria-label="left"
      ></button>
      <button
        type="button"
        className={swiperStyles.customNext}
        aria-label="right"
      ></button>
    </div>
  );
};
