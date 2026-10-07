import { useNavigate } from "react-router-dom";
import { Box, IconButton, CircularProgress } from "@mui/material";
import { useState } from "react";
import { useTranslation } from "react-i18next";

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

const advantages = [
  {
    title: "advantages.reliable.title",
    description: "advantages.reliable.description",
    icon: <LockOutlinedIcon className={styles.iconBlue} />,
  },
  {
    title: "advantages.fast.title",
    description: "advantages.fast.description",
    icon: <ShieldOutlinedIcon className={styles.iconBlue} />,
  },
  {
    title: "advantages.convenient.title",
    description: "advantages.convenient.description",
    icon: <CheckCircleOutlineIcon className={styles.iconBlue} />,
  },
];

export default function OpenCurrentAccountPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [gender, setGender] = useState<"male" | "female">("male");

  const [isLoading, setIsLoading] = useState(false);


  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);


    try {
      const requestBody = {
        userId: "1",
        initialBalance: 0,
        currency: "RUB",
        accountType: "CHECKING"
      };

      const response = await fetch("/api/accounts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });
      if (response.status === 201) {
        alert("Счет успешно создан");
        navigate(-1);
      } else if (response.status === 400) {
        alert("Ошибка валидации входных данных");
      } else if (response.status === 404) {
        alert("Пользователь не найден");
      } else if(response.status === 409) {
        alert("Конфликт: превышен лимит счетов")
      }
    } catch (error) {
      console.error("Сетевая ошибка:", error);
      alert("Не удалось связаться с сервером");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.pageContainer}>
      <Box className={layoutStyles.stack}>
        <Box className={styles.pageHeader}>
          <IconButton onClick={() => navigate(-1)} className={styles.backButton}>
            <ArrowBackIcon className={styles.arrowBackIcon} />
          </IconButton>
          <Box className={styles.titleBlock}>
            <h1 className={styles.pageTitle}>{t("openCurrentAccountPage.title")}</h1>
            <p className={styles.pageSubtitle}>{t("openCurrentAccountPage.subtitle")}</p>
          </Box>
        </Box>

        <Box className={styles.stepperContainer}>
          <div className={styles.step}>
            {/* ИСПРАВЛЕНО: синтаксис кавычек в className */}
            <div className={`${styles.stepCircle} ${styles.activeStep}`}>1</div>
            <span className={`${styles.stepLabel} ${styles.activeLabel}`}>
              {t("openCurrentAccountPage.steps.personalData")}
            </span>
          </div>
          <div className={styles.stepLine}></div>
          <div className={styles.step}>
            <div className={styles.stepCircle}>2</div>
            <span className={styles.stepLabel}>
              {t("openCurrentAccountPage.steps.passportData")}
            </span>
          </div>
          <div className={styles.stepLine}></div>
          <div className={styles.step}>
            <div className={styles.stepCircle}>3</div>
            <span className={styles.stepLabel}>
              {t("openCurrentAccountPage.steps.confirmation")}
            </span>
          </div>
        </Box>

        <Box className={styles.layoutGrid}>
          {/* 3. ДОБАВЛЕНО: Обернули секцию с инпутами в тег <form> */}
          <Box component="form" onSubmit={handleSubmit} className={styles.formSection}>
            <Box className={styles.formHeader}>
              <h2 className={styles.formTitle}>{t("openCurrentAccountPage.title")}</h2>
              <span className={styles.stepBadge}>
                {t("openCurrentAccountPage.stepBadge")}
              </span>
            </Box>

            <Box className={styles.inputGrid3}>
              <InputField
                label={t("openCurrentAccountPage.fields.lastName")}
                placeholder={t("openCurrentAccountPage.placeholders.lastName")}
                icon={<PersonOutlineIcon />}
              />
              <InputField
                label={t("openCurrentAccountPage.fields.firstName")}
                placeholder={t("openCurrentAccountPage.placeholders.firstName")}
                icon={<PersonOutlineIcon />}
              />
              <InputField
                label={t("openCurrentAccountPage.fields.middleName")}
                placeholder={t("openCurrentAccountPage.placeholders.middleName")}
                icon={<PersonOutlineIcon />}
              />
            </Box>

            <Box className={styles.inputGrid2}>
              <InputField
                label={t("openCurrentAccountPage.fields.birthDate")}
                placeholder={t("openCurrentAccountPage.placeholders.birthDate")}
                icon={<CalendarTodayIcon />}
              />
              <Box className={styles.inputGroup}>
                <label className={styles.label}>
                  {t("openCurrentAccountPage.fields.gender")}
                </label>
                <Box className={styles.genderToggle}>
                  {/* ИСПРАВЛЕНО: синтаксис кавычек */}
                  <button
                    type="button" // Чтобы кнопки пола не отправляли форму
                    className={`${styles.genderBtn} ${gender === "male" ? styles.activeGender : ""}`}
                    onClick={() => setGender("male")}
                  >
                    {t("openCurrentAccountPage.gender.male")}
                  </button>
                  <button
                    type="button"
                    className={`${styles.genderBtn} ${gender === "female" ? styles.activeGender : ""}`}
                    onClick={() => setGender("female")}
                  >
                    {t("openCurrentAccountPage.gender.female")}
                  </button>
                </Box>
              </Box>
            </Box>

            <Box className={styles.inputGrid2}>
              <InputField
                label={t("openCurrentAccountPage.fields.phone")}
                placeholder={t("openCurrentAccountPage.placeholders.phone")}
                icon={<PhoneOutlinedIcon />}
              />
              <InputField
                label={t("openCurrentAccountPage.fields.email")}
                placeholder="example@mail.ru"
                icon={<MailOutlineIcon />}
              />
            </Box>

            <Box className={styles.addressHeader}>
              <h3 className={styles.addressTitle}>
                {t("openCurrentAccountPage.address.title")}
              </h3>
            </Box>

            <Box className={styles.inputGrid2}>
              <InputField
                label={t("openCurrentAccountPage.address.city")}
                placeholder={t("openCurrentAccountPage.placeholders.city")}
                icon={<LocationOnOutlinedIcon />}
              />
              <InputField
                label={t("openCurrentAccountPage.address.street")}
                placeholder={t("openCurrentAccountPage.placeholders.street")}
                icon={<SignpostOutlinedIcon />}
              />
            </Box>

            <Box className={styles.inputGrid3}>
              <InputField
                label={t("openCurrentAccountPage.address.house")}
                placeholder={t("openCurrentAccountPage.placeholders.house")}
                icon={<HomeOutlinedIcon />}
              />
              <InputField
                label={t("openCurrentAccountPage.address.building")}
                placeholder={t("openCurrentAccountPage.placeholders.building")}
                icon={<DomainOutlinedIcon />}
              />
              <InputField
                label={t("openCurrentAccountPage.address.apartment")}
                placeholder={t("openCurrentAccountPage.placeholders.apartment")}
                icon={<MeetingRoomOutlinedIcon />}
              />
            </Box>

            {/* 4. ДОБАВЛЕНО: Кнопка теперь типа submit, реагирует на загрузку */}
            <button
              type="submit"
              className={styles.submitButton}
              disabled={isLoading}
            >
              {isLoading ? (
                <CircularProgress size={20} color="inherit" />
              ) : (
                <>
                  {t("openCurrentAccountPage.submitButton")} <ArrowForwardIcon fontSize="small" />
                </>
              )}
            </button>
          </Box>

          <Box className={styles.infoSidebar}>
            <Box className={styles.advantagesCard}>
              <Box className={styles.advantagesHeader}>
                <ShieldOutlinedIcon className={styles.iconBlueBig} />
                <h4 className={styles.advantagesTitle}>
                  {t("openCurrentAccountPage.sidebarTitle")}
                </h4>
                <p className={styles.advantagesDesc}>
                  {t("openCurrentAccountPage.sidebarDesc")}
                </p>
              </Box>

              <Box className={styles.advantagesList}>
                {advantages.map((adv, idx) => (
                  <Box key={idx} className={styles.advantageItem}>
                    <Box className={styles.advantagesIconWrapper}>{adv.icon}</Box>
                    <p className={styles.advantagesItemText}> {t(adv.description)}</p>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </div>
  );
}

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
