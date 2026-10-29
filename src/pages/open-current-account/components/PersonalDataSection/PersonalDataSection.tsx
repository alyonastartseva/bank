import { Box, Grid } from "@mui/material";
import { useTranslation } from "react-i18next";
import { InputField } from "@/shared/ui/InputField/InputField";

import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import MailOutlineIcon from "@mui/icons-material/MailOutline";

import styles from "./PersonalDataSection.module.css";

interface PersonalDataSectionProps {
  gender: string;
  setGender: (value: "male" | "female") => void;
}

export function PersonalDataSection({ gender, setGender }: PersonalDataSectionProps) {
  const { t } = useTranslation();

  return (
    <>
      <Grid container spacing={2.5} sx={{ width: "100%", m: 0 }}>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <InputField
            label={t("openCurrentAccountPage.fields.lastName")}
            placeholder={t("openCurrentAccountPage.placeholders.lastName")}
            icon={<PersonOutlineIcon />}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <InputField
            label={t("openCurrentAccountPage.fields.firstName")}
            placeholder={t("openCurrentAccountPage.placeholders.firstName")}
            icon={<PersonOutlineIcon />}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <InputField
            label={t("openCurrentAccountPage.fields.middleName")}
            placeholder={t("openCurrentAccountPage.placeholders.middleName")}
            icon={<PersonOutlineIcon />}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <InputField
            label={t("openCurrentAccountPage.fields.birthDate")}
            placeholder={t("openCurrentAccountPage.placeholders.birthDate")}
            icon={<CalendarTodayIcon />}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Box className={styles.inputGroup}>
            <label className={styles.label}>
              {t("openCurrentAccountPage.fields.gender")}
            </label>
            <Box className={styles.genderToggle}>
              <button
                type="button"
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
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <InputField
            label={t("openCurrentAccountPage.fields.phone")}
            placeholder={t("openCurrentAccountPage.placeholders.phone")}
            icon={<PhoneOutlinedIcon />}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <InputField
            label={t("openCurrentAccountPage.fields.email")}
            placeholder="example@mail.ru"
            icon={<MailOutlineIcon />}
          />
        </Grid>
      </Grid>
    </>
  );
}
