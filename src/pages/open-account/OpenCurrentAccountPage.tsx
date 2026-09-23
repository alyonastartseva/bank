import { useNavigate } from "react-router-dom";
import { Box, IconButton, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { useState } from "react";

// Иконки MUI
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import SignpostOutlinedIcon from "@mui/icons-material/SignpostOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import DomainOutlinedIcon from "@mui/icons-material/DomainOutlined";
import MeetingRoomOutlinedIcon from "@mui/icons-material/MeetingRoomOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import styles from "./OpenCurrentAccountPage.module.css";
import layoutStyles from "@/shared/styles/pageLayout.module.css";

const securityAdvantages = [
  {
    title: "Данные передаются по защищенному каналу",
    icon: <LockOutlinedIcon className={styles.iconGray} />,
  },
  {
    title: "Соответствуем требованиям банковского законодательства",
    icon: <ShieldOutlinedIcon className={styles.iconGray} />,
  },
  {
    title: "Используем современные методы шифрования",
    icon: <CheckCircleOutlineIcon className={styles.iconGray} />,
  },
];

export default function OpenCurrentAccountPage() {
  const navigate = useNavigate();
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

  const [gender, setGender] = useState<"male" | "female">("male");

  return (
    <div className={styles.pageContainer}>
      <Box className={layoutStyles.stack || ""}>
        {/* Шапка страницы */}
        <Box className={styles.pageHeader}>
          <IconButton onClick={() => navigate(-1)} className={styles.backButton}>
            <ArrowBackIcon className={styles.arrowBackIcon} />
          </IconButton>
          <Box className={styles.titleBlock}>
            <h1 className={styles.pageTitle}>Открыть текущий счет</h1>
            <p className={styles.pageSubtitle}>
              Заполните личные данные для открытия текущего счета.
              <br />
              Это займет не более 5 минут.
            </p>
          </Box>
        </Box>

        {/* Прогресс-бар (Stepper) */}
        <Box className={styles.stepperContainer}>
          <div className={styles.step}>
            <div className={`${styles.stepCircle} ${styles.activeStep}`}>1</div>
            <span className={`${styles.stepLabel} ${styles.activeLabel}`}>
              Личные данные
            </span>
          </div>
          <div className={styles.stepLine}></div>
          <div className={styles.step}>
            <div className={styles.stepCircle}>2</div>
            <span className={styles.stepLabel}>Паспортные данные</span>
          </div>
          <div className={styles.stepLine}></div>
          <div className={styles.step}>
            <div className={styles.stepCircle}>3</div>
            <span className={styles.stepLabel}>Подтверждение</span>
          </div>
        </Box>

        <Box className={styles.layoutGrid}>
          {/* Левая часть: Форма */}
          <Box className={styles.formSection}>
            <Box className={styles.formHeader}>
              <h2 className={styles.formTitle}>Личные данные</h2>
              <span className={styles.stepBadge}>Шаг 1 из 3</span>
            </Box>

            {/* Блок: ФИО */}
            <Box className={styles.inputGrid3}>
              <InputField
                label="Фамилия"
                placeholder="Введите фамилию"
                icon={<PersonOutlineIcon />}
              />
              <InputField
                label="Имя"
                placeholder="Введите имя"
                icon={<PersonOutlineIcon />}
              />
              <InputField
                label="Отчество"
                placeholder="Введите отчество"
                icon={<PersonOutlineIcon />}
              />
            </Box>

            {/* Блок: Дата и Пол */}
            <Box className={styles.inputGrid2}>
              <InputField
                label="Дата рождения"
                placeholder="ДД.ММ.ГГГГ"
                icon={<CalendarTodayIcon />}
              />
              <Box className={styles.inputGroup}>
                <label className={styles.label}>Пол</label>
                <Box className={styles.genderToggle}>
                  <button
                    className={`${styles.genderBtn} ${gender === "male" ? styles.activeGender : ""}`}
                    onClick={() => setGender("male")}
                  >
                    Мужской
                  </button>
                  <button
                    className={`${styles.genderBtn} ${gender === "female" ? styles.activeGender : ""}`}
                    onClick={() => setGender("female")}
                  >
                    Женский
                  </button>
                </Box>
              </Box>
            </Box>

            {/* Блок: Контакты */}
            <Box className={styles.inputGrid2}>
              <InputField
                label="Мобильный телефон"
                placeholder="+7 (___) ___-__-__"
                icon={<PhoneOutlinedIcon />}
              />
              <InputField
                label="Email"
                placeholder="example@mail.ru"
                icon={<MailOutlineIcon />}
              />
            </Box>

            {/* Блок: Адрес */}
            <Box className={styles.addressHeader}>
              <h3 className={styles.addressTitle}>Адрес регистрации</h3>
            </Box>

            <Box className={styles.inputGrid2}>
              <InputField
                label="Город"
                placeholder="Введите город"
                icon={<LocationOnOutlinedIcon />}
              />
              <InputField
                label="Улица"
                placeholder="Введите улицу"
                icon={<SignpostOutlinedIcon />}
              />
            </Box>

            <Box className={styles.inputGrid3}>
              <InputField
                label="Дом"
                placeholder="Введите дом"
                icon={<HomeOutlinedIcon />}
              />
              <InputField
                label="Корпус"
                placeholder="Введите корпус"
                icon={<DomainOutlinedIcon />}
              />
              <InputField
                label="Квартира"
                placeholder="Введите квартиру"
                icon={<MeetingRoomOutlinedIcon />}
              />
            </Box>

            {/* Кнопка отправки */}
            <button className={styles.submitButton}>
              Далее <ArrowForwardIcon fontSize="small" />
            </button>
          </Box>

          {/* Правая часть: Сайдбар безопасности (только Desktop) */}
          {isDesktop && (
            <Box className={styles.infoSidebar}>
              <Box className={styles.securityCard}>
                <Box className={styles.securityHeader}>
                  <ShieldOutlinedIcon className={styles.iconBlueBig} />
                  <h4 className={styles.securityTitle}>Ваши данные под защитой</h4>
                </Box>
                <p className={styles.securityDesc}>
                  Мы гарантируем полную конфиденциальность и безопасность вашей
                  информации.
                </p>
                <Box className={styles.securityList}>
                  {securityAdvantages.map((adv, idx) => (
                    <Box key={idx} className={styles.securityItem}>
                      <Box className={styles.securityIconWrapper}>{adv.icon}</Box>
                      <p className={styles.securityItemText}>{adv.title}</p>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          )}
        </Box>
      </Box>
    </div>
  );
}

// Вспомогательный компонент для инпута с иконкой
function InputField({
  label,
  placeholder,
  icon,
}: {
  label: string;
  placeholder: string;
  icon: React.ReactNode;
}) {
  return (
    <Box className={styles.inputGroup}>
      <label className={styles.label}>{label}</label>
      <Box className={styles.inputWrapper}>
        <Box className={styles.inputIcon}>{icon}</Box>
        <input type="text" className={styles.inputElement} placeholder={placeholder} />
      </Box>
    </Box>
  );
}
