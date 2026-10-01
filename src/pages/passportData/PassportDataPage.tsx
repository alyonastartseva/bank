import { useNavigate } from "react-router-dom";
import { Box, IconButton } from "@mui/material";
import { useTranslation } from "react-i18next";


import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckIcon from "@mui/icons-material/Check";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import NumbersOutlinedIcon from "@mui/icons-material/NumbersOutlined";
import OutputOutlinedIcon from "@mui/icons-material/OutputOutlined";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";

import styles from "./PassportDataPage.module.css";
import layoutStyles from "@/shared/styles/pageLayout.module.css";

export default function PassportDataPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className={styles.pageContainer}>
      <Box className={layoutStyles.stack}>

        <Box className={styles.pageHeader}>
          <IconButton onClick={() => navigate(-1)} className={styles.backButton}>
            <ArrowBackIcon className={styles.arrowBackIcon} />
          </IconButton>
          <Box className={styles.titleBlock}>
            <h1 className={styles.pageTitle}>{t("passportDataPage.title")}</h1>
            <p className={styles.pageSubtitle}>
              {t("passportDataPage.subtitle")}
            </p>
          </Box>
        </Box>


        <Box className={styles.stepperContainer}>
          <div className={styles.step}>
            <div className={`${styles.stepCircle} ${styles.completedStep}`}>
              <CheckIcon fontSize="small" sx={{ color: '#fff' }} />
            </div>
            <span className={`${styles.stepLabel} ${styles.completedLabel}`}>
              {t("openCurrentAccountPage.steps.personalData", "Личные данные")}
            </span>
          </div>
          <div className={`${styles.stepLine} ${styles.completedLine}`}></div>
          <div className={styles.step}>
            <div className={`${styles.stepCircle} ${styles.activeStep}`}>2</div>
            <span className={`${styles.stepLabel} ${styles.activeLabel}`}>
              {t("openCurrentAccountPage.steps.passportData", "Паспортные данные")}
            </span>
          </div>
          <div className={styles.stepLine}></div>
          <div className={styles.step}>
            <div className={styles.stepCircle}>3</div>
            <span className={styles.stepLabel}>
              {t("openCurrentAccountPage.steps.confirmation", "Подтверждение")}
            </span>
          </div>
        </Box>


        <Box className={styles.layoutSingleColumn}>
          <Box className={styles.formSection}>
            <Box className={styles.formHeader}>
              <h2 className={styles.formTitle}>{t("passportDataPage.formTitle")}</h2>
              <span className={styles.stepBadge}>
                {t("passportDataPage.stepBadge")}
              </span>
            </Box>


            <Box className={styles.sectionHeader}>
              <h3 className={styles.sectionTitle}>
                {t("passportDataPage.russianPassport")}
              </h3>
            </Box>


            <Box className={styles.inputGrid3}>
              <InputField
                label={t("passportDataPage.fields.series")}
                placeholder="0000 000000"
                icon={<BadgeOutlinedIcon />}
              />
              <InputField
                label={t("passportDataPage.fields.issueDate", "Дата выдачи")}
                placeholder="ДД.ММ.ГГГГ"
                icon={<CalendarTodayIcon />}
              />
              <InputField
                label={t("passportDataPage.fields.issuedBy", "Кем выдан")}
                placeholder="Например: УМВД России по г. Москве"
                icon={<ArticleOutlinedIcon />}
              />
            </Box>

            {/* Сетка 2 колонки (Код, Дата окончания) */}
            <Box className={styles.inputGrid2}>
              <InputField
                label={t("passportDataPage.fields.departmentCode", "Код подразделения")}
                placeholder="000-000"
                icon={<NumbersOutlinedIcon />}
              />
              <InputField
                label={t("passportDataPage.fields.expiryDate", "Дата окончания срока действия")}
                placeholder="ДД.ММ.ГГГГ"
                icon={<CalendarTodayIcon />}
              />
            </Box>

            {/* Поле на всю ширину (Место рождения) */}
            <Box className={styles.inputGrid1}>
              <InputField
                label={t("passportDataPage.fields.birthPlace", "Место рождения")}
                placeholder="Например: г. Москва"
                icon={<OutputOutlinedIcon />}
              />
            </Box>

            {/* Заголовок для загрузки */}
            <Box className={styles.sectionHeader} style={{ marginTop: '24px' }}>
              <h3 className={styles.sectionTitle}>
                {t("passportDataPage.uploadTitle", "Паспорт (скан или фото)")}
              </h3>
            </Box>

            {/* Блок загрузки и безопасности */}
            <Box className={styles.uploadSectionGrid}>

              {/* Зона Drag & Drop */}
              <Box className={styles.uploadZone}>
                <Box className={styles.uploadIconWrapper}>
                  <CloudUploadOutlinedIcon className={styles.uploadIcon} />
                </Box>
                <Box className={styles.uploadTextWrapper}>
                  <p className={styles.uploadTitle}>Загрузите фото или скан паспорта</p>
                  <p className={styles.uploadSubtitle}>Формат: JPG, PNG, PDF. Размер до 10 МБ</p>
                </Box>
              </Box>

              {/* Плашка безопасности */}
              <Box className={styles.securityBox}>
                <Box className={styles.securityIconWrapper}>
                  <ShieldOutlinedIcon className={styles.securityIcon} />
                </Box>
                <Box className={styles.securityTextWrapper}>
                  <p className={styles.securityTitle}>Безопасность ваших данных</p>
                  <p className={styles.securitySubtitle}>
                    Мы используем современные технологии шифрования и надежно защищаем ваши персональные данные.
                  </p>
                </Box>
              </Box>

            </Box>

            {/* Кнопки навигации */}
            <Box className={styles.actionButtons}>
              <button
                className={styles.backBtnOutline}
                onClick={() => navigate(-1)}
              >
                <ArrowBackIcon fontSize="small" />
                {t("common.back", "Назад")}
              </button>
              <button
                className={styles.submitButton}
                onClick={() => navigate('/step-3')} // Замени на нужный роут
              >
                {t("common.continue", "Продолжить")}{" "}
                <ArrowForwardIcon fontSize="small" />
              </button>
            </Box>

          </Box>
        </Box>
      </Box>
    </div>
  );
}

// Компонент InputField оставляем таким же, как на предыдущей странице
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
