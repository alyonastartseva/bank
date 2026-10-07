import { Box } from "@mui/material";
import React from "react";
import styles from "./InputField.module.css";

export function InputField({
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
