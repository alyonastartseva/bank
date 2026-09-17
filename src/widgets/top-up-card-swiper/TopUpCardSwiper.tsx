import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import CardComponent from "@/widgets/card/CardComponent";
import styles from "./TopUpCardSwiper.module.css";
import { cardMock } from "@/widgets/card/cardMock";
import type { cardType } from "@/shared/types/cardType";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

const cards: cardType[] = [
  cardMock,
  {
    id: "card-2",
    number: "5412751234567890",
    holder: "AR Jonson",
    expiryDate: "12/2028",
    cvv: "123",
    brand: "mastercard",
  },
  {
    id: "card-3",
    number: "4000123412341234",
    holder: "AR Jonson",
    expiryDate: "08/2029",
    cvv: "456",
    brand: "mastercard",
  },
];
export const TopUpCardSwiper = () => {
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
        {cards.map((card) => (
          <SwiperSlide key={card.id} className={styles.slide}>
            <div className={styles.cardWrapper}>
              <CardComponent card={card}  />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <button type="button" className={styles.customPrev} aria-label="Предыдущая карта">
        <ChevronLeftIcon />
      </button>

      <button type="button" className={styles.customNext} aria-label="Следующая карта">
        <ChevronRightIcon />
      </button>
    </div>
  );
};
