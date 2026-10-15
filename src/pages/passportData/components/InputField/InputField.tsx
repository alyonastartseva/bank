import React from "react";
import { Box } from "@mui/material"; // Возможно, понадобится импортировать Box, если он используется в стилях
import styles from "../../PassportDataPage.module.css"; // Путь к стилям должен быть корректным относительно этого файла

interface InputFieldProps {
  label: string;
  placeholder: string;
  icon: React.ReactNode;
  maxLength?: number;
  allowOnlyNumbers?: boolean;
  value: string;
  onChange: (value: string) => void;
}

export function InputField({
  label,
  placeholder,
  icon,
  maxLength,
  allowOnlyNumbers,
  value,
  onChange,
}: InputFieldProps) {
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
