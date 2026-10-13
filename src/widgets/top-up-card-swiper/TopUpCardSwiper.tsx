import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import CardComponent from "@/widgets/card/CardComponent";
import styles from "./TopUpCardSwiper.module.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useTranslation } from "react-i18next";
import { cardsMock } from "./model/mocks";

export const TopUpCardSwiper = () => {
  const { t } = useTranslation();
  return (
    <div className={styles.swiperWrapper}>
      <Swiper
        className={styles.cardsSwiper}
        slidesPerView={1}
        centeredSlides
        grabCursor
        modules={[Navigation, Pagination]}
        navigation={{
          prevEl: `.${styles.customPrev}`,
          nextEl: `.${styles.customNext}`,
        }}
        pagination={{ clickable: true }}
      >
        {cardsMock.map((card) => (
          <SwiperSlide key={card.id} className={styles.slide}>
            <div className={styles.cardWrapper}>
              <CardComponent card={card} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <button
        type="button"
        className={styles.customPrev}
        aria-label={t("topUp.cardSwiper.ariaLabel.left")}
      >
        <ChevronLeftIcon />
      </button>

      <button
        type="button"
        className={styles.customNext}
        aria-label={t("topUp.cardSwiper.ariaLabel.right")}
      >
        <ChevronRightIcon />
      </button>
    </div>
  );
};
