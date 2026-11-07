import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import { InputField } from "@/shared/ui/InputField/InputField";

import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import MailOutlineIcon from "@mui/icons-material/MailOutlined";

import styles from "./PersonalDataSection.module.css";
export interface PersonalFormData {
  lastName: string;
  firstName: string;
  middleName: string;
  birthDate: string;
  phone: string;
  email: string;
}

interface PersonalDataSectionProps {
  formData: PersonalFormData;
  onFieldChange: (field: keyof PersonalFormData) => (value: string) => void;
  gender: string;
  setGender: (value: "male" | "female") => void;
}

export function PersonalDataSection({
  formData,
  onFieldChange,
  gender,
  setGender,
}: PersonalDataSectionProps) {
  const { t } = useTranslation();

  return (
    <>
      <Box className={styles.inputGrid3}>
        <InputField
          label={t("openCurrentAccountPage.fields.lastName")}
          placeholder={t("openCurrentAccountPage.placeholders.lastName")}
          icon={<PersonOutlineIcon />}
          maxLength={50}
          allowOnlyLetters={true}
          value={formData.lastName}
          onChange={onFieldChange("lastName")}
        />

        <InputField
          label={t("openCurrentAccountPage.fields.firstName")}
          placeholder={t("openCurrentAccountPage.placeholders.firstName")}
          icon={<PersonOutlineIcon />}
          maxLength={50}
          allowOnlyLetters={true}
          value={formData.firstName}
          onChange={onFieldChange("firstName")}
        />
        <InputField
          label={t("openCurrentAccountPage.fields.middleName")}
          placeholder={t("openCurrentAccountPage.placeholders.middleName")}
          icon={<PersonOutlineIcon />}
          maxLength={50}
          allowOnlyLetters={true}
          value={formData.middleName}
          onChange={onFieldChange("middleName")}
        />
      </Box>

      <Box className={styles.inputGrid2}>
        <InputField
          label={t("openCurrentAccountPage.fields.birthDate")}
          placeholder={t("openCurrentAccountPage.placeholders.birthDate")}
          icon={<CalendarTodayIcon />}
          maxLength={10}
          allowOnlyNumbers={true}
          value={formData.birthDate}
          onChange={onFieldChange("birthDate")}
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
          maxLength={11}
          allowOnlyNumbers={true}
          value={formData.phone}
          onChange={onFieldChange("phone")}
        />
        <InputField
          label={t("openCurrentAccountPage.fields.email")}
          placeholder="example@mail.ru"
          icon={<MailOutlineIcon />}
          maxLength={100}
          value={formData.email}
          onChange={onFieldChange("email")}
        />
      </Box>
    </>
  );
}
