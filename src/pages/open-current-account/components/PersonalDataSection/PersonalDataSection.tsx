import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import { InputField } from "@/shared/ui/InputField/InputField";

import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import MailOutlineIcon from "@mui/icons-material/MailOutlined";

import styles from "./PersonalDataSection.module.css";

interface PersonalDataSectionProps {
  gender: string;
  setGender: (value: "male" | "female") => void;
}

export function PersonalDataSection({ gender, setGender }: PersonalDataSectionProps) {
  const { t } = useTranslation();

  return (
    <>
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
            <button
              className={`${styles.genderBtn} ${gender === "male" ? styles.activeGender : ""}`}
              onClick={() => setGender("male")}
            >
              {t("openCurrentAccountPage.gender.male")}
            </button>
            <button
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
    </>
  );
}
