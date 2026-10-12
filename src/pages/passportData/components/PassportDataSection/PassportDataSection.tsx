import { Box, Grid } from "@mui/material";
import { useTranslation } from "react-i18next";
import React from "react";

import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import NumbersOutlinedIcon from "@mui/icons-material/NumbersOutlined";
import OutputOutlinedIcon from "@mui/icons-material/OutputOutlined";

import styles from "../../PassportDataPage.module.css";
import type { PassportFormData } from "../../PassportDataPage";

interface PassportDataSectionProps {
  formData: PassportFormData;
  onFieldChange: (field: keyof PassportFormData) => (value: string) => void;
}

export function PassportDataSection({
  formData,
  onFieldChange,
}: PassportDataSectionProps) {
  const { t } = useTranslation();

  return (
    <>
      <Box className={styles.sectionHeader} mb={2}>
        <h3 className={styles.sectionTitle}>{t("passportDataPage.russianPassport")}</h3>
      </Box>

      <Grid container spacing={2.5} sx={{ width: "100%", m: 0 }}>
        <Grid item xs={12} sm={6} md={4}>
          <InputField
            label={t("passportDataPage.fields.series")}
            placeholder={t("passportDataPage.placeholders.series")}
            icon={<BadgeOutlinedIcon />}
            maxLength={10}
            allowOnlyNumbers={true}
            value={formData.series}
            onChange={onFieldChange("series")}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <InputField
            label={t("passportDataPage.fields.issueDate")}
            placeholder={t("passportDataPage.placeholders.issueDate")}
            icon={<CalendarTodayIcon />}
            maxLength={10}
            allowOnlyNumbers={true}
            value={formData.issueDate}
            onChange={onFieldChange("issueDate")}
          />
        </Grid>

        <Grid item xs={12} sm={12} md={4}>
          <InputField
            label={t("passportDataPage.fields.issuedBy")}
            placeholder={t("passportDataPage.placeholders.issuedBy")}
            icon={<ArticleOutlinedIcon />}
            maxLength={250}
            value={formData.issuedBy}
            onChange={onFieldChange("issuedBy")}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <InputField
            label={t("passportDataPage.fields.departmentCode")}
            placeholder={t("passportDataPage.placeholders.departmentCode")}
            icon={<NumbersOutlinedIcon />}
            maxLength={7}
            allowOnlyNumbers={true}
            value={formData.departmentCode}
            onChange={onFieldChange("departmentCode")}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <InputField
            label={t("passportDataPage.fields.expiryDate")}
            placeholder={t("passportDataPage.placeholders.expiryDate")}
            icon={<CalendarTodayIcon />}
            maxLength={10}
            allowOnlyNumbers={true}
            value={formData.expiryDate}
            onChange={onFieldChange("expiryDate")}
          />
        </Grid>

        <Grid item xs={0} md={4} sx={{ display: { xs: "none", md: "block" } }} />
        <Grid item xs={12} sm={8}>
          <InputField
            label={t("passportDataPage.fields.birthPlace")}
            placeholder={t("passportDataPage.placeholders.birthPlace")}
            icon={<OutputOutlinedIcon />}
            maxLength={150}
            value={formData.birthPlace}
            onChange={onFieldChange("birthPlace")}
          />
        </Grid>
      </Grid>
    </>
  );
}

function InputField({
  label,
  placeholder,
  icon,
  maxLength,
  allowOnlyNumbers,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  icon: React.ReactNode;
  maxLength?: number;
  allowOnlyNumbers?: boolean;
  value: string;
  onChange: (value: string) => void;
}) {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let inputValue = e.target.value;

    if (allowOnlyNumbers) {
      let newInputValue = "";
      for (let i = 0; i < inputValue.length; i++) {
        const char = inputValue[i];
        if (char >= "0" && char <= "9") {
          newInputValue += char;
        }
      }
      inputValue = newInputValue;
    }

    onChange(inputValue);
  };
  return (
    <Box className={styles.inputGroup}>
      <label className={styles.label}>{label}</label>
      <Box className={styles.inputWrapper}>
        <Box className={styles.inputIcon}>{icon}</Box>
        <input
          type="text"
          className={styles.inputElement}
          placeholder={placeholder}
          maxLength={maxLength}
          value={value}
          onChange={handleInputChange}
        />
      </Box>
    </Box>
  );
}
